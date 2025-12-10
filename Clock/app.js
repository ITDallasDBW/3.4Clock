const secondHandle = document.querySelector(".handle__second");
const minuteHandle = document.querySelector(".handle__minute");
const hourHandle = document.querySelector(".handle__hour");

// requestAnimationFrame(setHandles);
setInterval(() => {
  setHandles();
}, 1000);

function setHandles() {
  const d = new Date();

  let hours = d.getHours();
  const minutes = d.getMinutes();
  const seconds = d.getSeconds();

  //SO...every second increments minute hand by 0.1 degree.
  const extraMinutesAngle = seconds * 0.1;
  const minutesAngle = minutes * 6 + extraMinutesAngle;

  //60 mimnutes increments hours by 30 degrees
  //1 minute increments hours by 30/60=0.5
  //SO
  const extraHoursAngle = minutes * 0.5;
  const hoursHandle = hours * 30 + extraHoursAngle;

  secondHandle.style.transform = `translateX(-50%) rotate(${seconds}deg)`;
  hourHandle.style.transform = `translateX(-50%) rotate(${hoursHandle}deg)`;
  minuteHandle.style.transform = `translateX(-50%) rotate(${minutesAngle}deg)`;

  //   requestAnimationFrame(setHandles);
}
