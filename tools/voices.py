"""Tạo giọng đọc mp3 cho mọi từ trong words.js (đọc theo đúng phiên âm ghi ở đó)
và mọi câu trong sentences.js, grammar.js, stories.js (1 giọng Mỹ, 1 giọng Anh).

pip install kokoro-onnx soundfile
Tải kokoro-v1.0.onnx và voices-v1.0.bin từ
https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0

python tools/voices.py <thư mục chứa 2 file trên> [us-f us-m uk-f uk-m cau-us cau-uk]
File đã có thì bỏ qua; muốn tạo lại thì xóa file đó trước.
"""
import json
import re
import subprocess
import sys
from pathlib import Path

import numpy as np
import onnxruntime as ort
import soundfile as sf
from kokoro_onnx import Kokoro

ROOT = Path(__file__).resolve().parent.parent
# Chọn theo điểm nhận dạng trên các từ ngắn; nhiều giọng khác của Kokoro thêm tiếng "ờ" trước từ đơn.
SPEAKER = {"us-f": "af_kore", "us-m": "am_puck", "uk-f": "bf_lily", "uk-m": "bm_fable"}
SENTENCE_SPEAKER = {"cau-us": SPEAKER["us-f"], "cau-uk": SPEAKER["uk-m"]}
VOWELS = "aæɑɒɔəɛɜɪiuʊʌeAIOQWY"


def to_kokoro(ipa, accent):
    """Đổi IPA từ điển sang bộ ký hiệu mà Kokoro được huấn luyện."""
    s = ipa.strip("/")
    pairs = [("tʃ", "ʧ"), ("dʒ", "ʤ"), ("eɪ", "A"), ("aɪ", "I"), ("aʊ", "W"), ("ɔɪ", "Y"), ("oʊ", "O"), ("əʊ", "Q")]
    pairs += [("eə", "ɛː"), ("e", "ɛ"), ("r", "ɹ")]
    if accent == "us":
        pairs += [("ɝː", "ɜɹ"), ("ɚ", "əɹ"), ("ː", "")]
    else:
        pairs += [("æ", "a")]
    for a, b in pairs:
        s = s.replace(a, b)
    s = s.replace("ɹɹ", "ɹ")
    if accent == "us":  # t giữa hai nguyên âm đọc nhẹ kiểu Mỹ: battery, potato
        s = re.sub(rf"(?<=[{VOWELS}ɹ])t(?=ə(?!n)|[ɪiO])", "T", s)
    words = []
    for w in s.split(" "):
        if not re.search("[ˈˌ]", w):
            w = "ˈ" + w
        words.append(re.sub(rf"([ˈˌ])([^{VOWELS}ˈˌ]*)", r"\2\1", w))  # dấu trọng âm đứng ngay trước nguyên âm
    return " ".join(words)


def tidy(audio):
    """Cắt khoảng lặng hai đầu và đưa về cùng độ lớn."""
    loud = np.flatnonzero(np.abs(audio) > 0.01 * np.abs(audio).max())
    audio = audio[max(0, loud[0] - 960): loud[-1] + 2400].copy()
    audio *= min(0.12 / np.sqrt(np.mean(audio**2)), 0.95 / np.abs(audio).max())
    audio[-480:] *= np.linspace(1, 0, 480)
    return np.concatenate([np.zeros(1200, audio.dtype), audio])


def sentence_phonemes(kokoro, text, accent, words):
    lang = f"en-{'us' if accent == 'us' else 'gb'}"
    s = kokoro.tokenizer.phonemize(text, lang)
    # espeak hay nhầm loại từ: live, lives, close trong các câu này luôn là động từ, và "used to" đọc là /juːs tə/.
    s = re.sub(r"\blˈaɪv", "lˈɪv", s)
    s = re.sub(r"kl(ˈ?)(oʊ|əʊ)s\b", r"kl\1\2z", s)
    s = re.sub(r"jˈuːzd?(?= ?t[əʊu])", "jˈuːs", s)
    s = re.sub(r"(mˈɪst[ɚə])\.", r"\1", s)  # dấu chấm của Mr. không phải chỗ ngắt câu
    if accent == "uk":
        s = s.replace("dˈɒsəl", "dˈəʊsaɪl").replace("mˈand", "mˈɑːnd")  # docile, demand
    if accent == "uk":  # espeak đọc fast, grass theo giọng miền Bắc; sửa về ɑː như phiên âm trong words.js
        for w in re.findall(r"[a-z]+", text.lower()):
            us, uk = words.get(w, ("", ""))
            if "æ" in us and "ɑː" in uk:
                bad = kokoro.tokenizer.phonemize(w, lang).strip("ˈˌ ")
                s = s.replace(bad, bad.replace("a", "ɑː"))
    return s


if __name__ == "__main__":
    models = Path(sys.argv[1])
    options = ort.SessionOptions()
    options.intra_op_num_threads = 4
    session = ort.InferenceSession(str(models / "kokoro-v1.0.onnx"), options, providers=["CPUExecutionProvider"])
    kokoro = Kokoro.from_session(session, str(models / "voices-v1.0.bin"))
    text = (ROOT / "words.js").read_text(encoding="utf-8")
    words = re.findall(r"^([^#\n|/]+?) \|[^|\n]+\| (/[^/]+/) \| (/[^/]+/) \|", text, re.M)
    for voice in sys.argv[2:] or [*SPEAKER, *SENTENCE_SPEAKER]:
        if voice in SENTENCE_SPEAKER:
            accent = voice[-2:]
            js = "Promise.all([import('./grammar.js'),import('./words.js')]).then(([s,w])=>console.log(JSON.stringify(s.SPOKEN.map(en=>[en,w.audio({en},process.argv[1])]))))"
            clips = json.loads(subprocess.run(["node", "-e", js, accent], cwd=ROOT, capture_output=True, check=True, encoding="utf-8").stdout)
            for text, file in clips:
                path = ROOT / file
                path.parent.mkdir(parents=True, exist_ok=True)
                if not path.exists():
                    phonemes = sentence_phonemes(kokoro, text, accent, {en: (us, uk) for en, us, uk in words})
                    audio, rate = kokoro.create(phonemes, voice=SENTENCE_SPEAKER[voice], speed=0.9, is_phonemes=True, trim=False)
                    sf.write(path, tidy(audio), rate, format="MP3")
            print(voice, len(clips), "câu", flush=True)
            continue
        accent = voice[:2]
        out = ROOT / "audio" / voice
        out.mkdir(parents=True, exist_ok=True)
        for en, us, uk in words:
            path = out / f"{en.replace(' ', '-')}.mp3"
            if path.exists():
                continue
            phonemes = to_kokoro(us if accent == "us" else uk, accent)
            unknown = set(phonemes) - set(kokoro.tokenizer.vocab)
            assert not unknown, f"{en}: ký hiệu lạ {unknown}"
            audio, rate = kokoro.create(phonemes + ".", voice=SPEAKER[voice], speed=0.9, lang=f"en-{'us' if accent == 'us' else 'gb'}", is_phonemes=True, trim=False)
            sf.write(path, tidy(audio), rate, format="MP3")
        print(voice, len(list(out.glob("*.mp3"))), "file", flush=True)
