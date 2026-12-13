export const metadata = { title: "Terms of Service" };

export default function Terms() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Legal</span>
          <h1>Website terms</h1>
          <p>Terms for using the AHSecomX website and its information.</p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <h2>Website information</h2>
          <p>Website content is provided for general information and does not constitute a binding offer or guarantee of business outcomes. Engagement scope and deliverables are defined in a separate written agreement.</p>
          <h2>Intellectual property</h2>
          <p>Unless stated otherwise, website text, design and branding belong to AHSecomX and may not be reused commercially without permission.</p>
          <h2>Third-party services</h2>
          <p>References to marketplaces and third-party platforms are for identification only. Their names and marks belong to their respective owners. AHSecomX is not affiliated with or endorsed by those platforms unless expressly stated.</p>
          <h2>Contact</h2>
          <p>Questions about these terms can be sent to <a href="mailto:ahsecomx@gmail.com">ahsecomx@gmail.com</a>.</p>
        </div>
      </section>
    </>
  );
}
