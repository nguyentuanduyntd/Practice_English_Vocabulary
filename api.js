// GitHub Pages chỉ chứa file tĩnh nên ở đó phải gọi sang Cloudflare; nơi khác thì API nằm cùng địa chỉ với web.
export const API = location.hostname.endsWith('.github.io') ? 'https://dan-tu.typhudatviet-server.workers.dev' : '';
