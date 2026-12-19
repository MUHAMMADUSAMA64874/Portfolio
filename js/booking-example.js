// An isolated example of the case study's routing logic. It never submits an application.
export function bookingPath(seats, waiting) {
  if (seats > 0) return ['Seat available', 'Enrolment form', 'Save application and notify admissions'];
  return ['Intake full', 'Waitlist form', waiting + 1 === 5
    ? 'Save request #5 and alert admissions'
    : 'Save request #' + (waiting + 1) + ' on the waitlist'];
}

export function mountBookingExample(root) {
  const examples = [
    {label:'Seats open', seats:2, waiting:0},
    {label:'Full class', seats:0, waiting:1},
    {label:'Fifth request', seats:0, waiting:4}
  ];
  root.innerHTML = `<h3>Try the booking logic</h3>
    <div class="scenarios" role="group" aria-label="Example booking scenarios"></div>
    <ol aria-live="polite" aria-atomic="true"></ol>
    <small>Illustration only. No bookings or emails are sent.</small>`;
  const choices = root.querySelector('.scenarios');
  const path = root.querySelector('ol');
  function show(example) {
    [...choices.children].forEach((btn,i) => btn.setAttribute('aria-pressed', examples[i] === example));
    path.replaceChildren(...bookingPath(example.seats, example.waiting).map(text => {
      const step = document.createElement('li');
      step.textContent = text;
      return step;
    }));
  }
  for (const example of examples) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = example.label;
    button.addEventListener('click', () => show(example));
    choices.append(button);
  }
  show(examples[0]);
}
