import fs from 'node:fs/promises';
import path from 'node:path';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  try {
    const payload = req.body;
    payload.id = Date.now().toString();
    payload.receivedAt = new Date().toISOString();

    // 在 Vercel 的 Serverless 環境中，/tmp 是唯一可寫入的暫存區
    // 注意：長期儲存建議使用資料庫（如 Upstash Redis 或 Supabase）
    // 但在教學階段，我們先示範接收邏輯
    console.log('雲端收到報名:', payload);
    
    return res.status(200).json({ 
      success: true, 
      message: '雲端接收成功！(注意：Serverless 暫存環境重啟後資料會消失)' 
    });
  } catch (error) {
    return res.status(500).json({ message: '雲端同步失敗' });
  }
}
