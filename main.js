class CountdownTimer {
  constructor({ selector, targetDate }) {
    this.selector = selector;
    this.targetDate = targetDate;
    this.root = document.querySelector(selector);

    if (!this.root) {
      return;
    }

    this.refs = {
      days: this.root.querySelector('[data-value="days"]'),
      hours: this.root.querySelector('[data-value="hours"]'),
      mins: this.root.querySelector('[data-value="mins"]'),
      secs: this.root.querySelector('[data-value="secs"]'),
    };
    this.intervalId = null;

    this.start();
  }

  start() {
    if (this.targetDate.getTime() - Date.now() <= 0) {
      this.render({ days: 0, hours: 0, mins: 0, secs: 0 });
      return;
    }

    this.update();
    this.intervalId = setInterval(() => {
      this.update();
    }, 1000);
  }

  stop() {
    clearInterval(this.intervalId);
    this.intervalId = null;
  }

  update() {
    const time = this.targetDate.getTime() - Date.now();

    if (time <= 0) {
      this.render({ days: 0, hours: 0, mins: 0, secs: 0 });
      this.stop();
      return;
    }

    const days = Math.floor(time / (1000 * 60 * 60 * 24));
    const hours = Math.floor((time % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((time % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((time % (1000 * 60)) / 1000);

    this.render({ days, hours, mins, secs });
  }

  pad(value) {
    return String(value).padStart(2, '0');
  }

  render({ days, hours, mins, secs }) {
    this.refs.days.textContent = this.pad(days);
    this.refs.hours.textContent = this.pad(hours);
    this.refs.mins.textContent = this.pad(mins);
    this.refs.secs.textContent = this.pad(secs);
  }
}

new CountdownTimer({
  selector: '#timer-1',
  targetDate: new Date('Jul 17, 2027'),
});
