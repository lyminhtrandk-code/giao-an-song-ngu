// Bộ dịch offline: chạy mô hình OPUS-MT (Helsinki-NLP, bản ONNX) ngay trong trình duyệt.
// Lần đầu tải mô hình (~100 MB) từ Hugging Face, sau đó lưu trong bộ nhớ đệm của trình duyệt.
import { pipeline, env } from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2';

env.allowLocalModels = false;
env.useBrowserCache = true;

const pipes = {};
function getPipe(model) {
  if (!pipes[model]) {
    pipes[model] = pipeline('translation', model, {
      dtype: 'q8',
      device: 'wasm',
      progress_callback: (p) => self.postMessage({ type: 'progress', ...p }),
    });
  }
  return pipes[model];
}

self.onmessage = async (e) => {
  const { id, type, model, texts } = e.data;
  try {
    const pipe = await getPipe(model);
    if (type === 'load') return self.postMessage({ id, result: true });
    const out = await pipe(texts, { max_new_tokens: 400 });
    const arr = Array.isArray(out) ? out : [out];
    self.postMessage({ id, result: arr.map((o) => (Array.isArray(o) ? o[0] : o).translation_text) });
  } catch (err) {
    delete pipes[model];
    self.postMessage({ id, error: String((err && err.message) || err) });
  }
};
