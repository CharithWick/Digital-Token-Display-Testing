const pad=n=>String(n).padStart(2,"0");
async function refresh(){try{const r=await fetch("/api/tokens",{cache:"no-store"});if(!r.ok)throw Error();const d=await r.json();document.getElementById("new-case").textContent=pad(d.new_case);document.getElementById("motion").textContent=pad(d.motion);const s=document.getElementById("status");s.textContent="SYSTEM CONNECTED";s.className="online"}catch(e){const s=document.getElementById("status");s.textContent="CONNECTION LOST – RETRYING";s.className="offline"}}
function clock(){document.getElementById("clock").textContent=new Date().toLocaleTimeString("en-GB")}
refresh();
setInterval(refresh,1000);

clock();
setInterval(clock,1000);

updateTimeSlots();
setInterval(updateTimeSlots,10000);
function updateTimeSlots() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Colombo",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).formatToParts(new Date());

  const hour = Number(parts.find(p => p.type === "hour").value);
  const minute = Number(parts.find(p => p.type === "minute").value);
  const current = hour * 60 + minute;

  const slots = [
    [510, 570, "08:30 AM – 09:30 AM"],
    [570, 630, "09:30 AM – 10:30 AM"],
    [630, 690, "10:30 AM – 11:30 AM"],
    [690, 750, "11:30 AM – 12:30 PM"],
    [780, 840, "01:00 PM – 02:00 PM"],
    [840, 900, "02:00 PM – 03:00 PM"]
  ];

  const activeSlot = slots.find(
    ([start, end]) => current >= start && current < end
  );

  ["new-case-slot", "motion-slot"].forEach(id => {
    const element = document.getElementById(id);

    if (activeSlot) {
      element.textContent = "CURRENT TIME SLOT: " + activeSlot[2];
      element.hidden = false;
    } else {
      element.textContent = "";
      element.hidden = true;
    }
  });
}