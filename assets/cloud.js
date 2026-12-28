// Public deployment URL only. Never put credentials here.
const SHEET_ENDPOINT = 'https://script.google.com/macros/s/AKfycbzs9_DQrSo29_cSEPDskxE_y3ntslqPHf5QwfekxnsoGeVM3ITVPFZnIYLWZpbnl55IfQ/exec'
const pagesMode = Boolean(SHEET_ENDPOINT) || location.hostname.endsWith('.github.io') || window.STATIC_WEDDING === true
async function sheetCall(action,data={},token=''){
 if(!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(SHEET_ENDPOINT))
  throw Error('Chưa kết nối Google Sheets. Cần đặt URL /exec trong assets/cloud.js.')
 const response=await fetch(SHEET_ENDPOINT,{
  method:'POST',credentials:'omit',referrerPolicy:'no-referrer',
  headers:{'Content-Type':'text/plain;charset=UTF-8'},
  body:JSON.stringify({action,data,token})
 }).then(r=>r.json()).catch(()=>{throw Error('Không xác minh được phản hồi từ Google. Hãy kiểm tra trước khi gửi lại.')})
 if(!response.ok)throw Error(response.error||'Google Sheets không phản hồi.')
 return response
}