function departure(start, travel, reserve) {
  if (!/^([01][0-9]|2[0-3]):[0-5][0-9]$/.test(start) || !Number.isInteger(travel) || !Number.isInteger(reserve) || travel < 0 || reserve < 0 || travel + reserve > 1440)
    throw new Error('Проверьте время и продолжительность');
  const [h,m] = start.split(':').map(Number);
  const day = h*60+m-travel-reserve;
  const minutes = (day+1440)%1440;
  return String(Math.floor(minutes/60)).padStart(2,'0')+':'+String(minutes%60).padStart(2,'0')+(day<0?' (предыдущий день)':'');
}
if (typeof document !== 'undefined') {
  document.getElementById('calc').onclick=()=>{
    try { document.getElementById('result').textContent=departure(document.getElementById('start').value,document.getElementById('travel').valueAsNumber,document.getElementById('reserve').valueAsNumber); }
    catch(e){document.getElementById('result').textContent=e.message;}
  };
}
if (typeof module !== 'undefined') module.exports = departure;
