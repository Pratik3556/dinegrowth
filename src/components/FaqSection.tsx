import { FAQS } from '../data/dinegrowthData';

export function FaqSection() {
  return (
    <section aria-labelledby="faq-title" className="section faqgrid" id="faq">
      <div>
        <span className="eyebrow">FAQ</span>
        <h2 id="faq-title">
          Good questions.
          <br />
          Clear answers.
        </h2>
      </div>

      <div>
        {FAQS.map((item) => (
          <details key={item.question} open={item.defaultOpen}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
