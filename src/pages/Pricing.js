import React from "react";
import "../styles/Pricing.css";

const Pricing = () => {
  const plans = [
    {
      id: 1,
      name: "Starter",
      price: "Free",
      description: "Perfect for beginners",
      features: [
        "✓ Upload 5 NFTs",
        "✓ Basic profile",
        "✓ Community access",
        "✗ Analytics",
        "✗ Priority support",
      ],
      button: "Get Started",
      popular: false,
    },
    {
      id: 2,
      name: "Professional",
      price: "$9.99",
      period: "/month",
      description: "For serious creators",
      features: [
        "✓ Upload 50 NFTs",
        "✓ Advanced profile",
        "✓ Community access",
        "✓ Analytics",
        "✗ Priority support",
      ],
      button: "Start Free Trial",
      popular: true,
    },
    {
      id: 3,
      name: "Enterprise",
      price: "$29.99",
      period: "/month",
      description: "For large creators",
      features: [
        "✓ Unlimited NFTs",
        "✓ Premium profile",
        "✓ Community access",
        "✓ Advanced Analytics",
        "✓ Priority 24/7 support",
      ],
      button: "Contact Sales",
      popular: false,
    },
  ];

  return (
    <div className="pricing-page">
      {/* Pricing Header */}
      <section className="pricing-header">
        <h1>Simple, Transparent Pricing</h1>
        <p>Choose the perfect plan for your NFT journey</p>
      </section>

      {/* Pricing Plans */}
      <section className="pricing-section">
        <div className="pricing-grid">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`pricing-card ${plan.popular ? "popular" : ""}`}
            >
              {plan.popular && <div className="popular-badge">Most Popular</div>}

              <h3>{plan.name}</h3>
              <p className="description">{plan.description}</p>

              <div className="price">
                <span className="amount">{plan.price}</span>
                {plan.period && <span className="period">{plan.period}</span>}
              </div>

              <button className={`plan-button ${plan.popular ? "primary" : "secondary"}`}>
                {plan.button}
              </button>

              <div className="features">
                <h4>What's included:</h4>
                <ul>
                  {plan.features.map((feature, idx) => (
                    <li key={idx}>{feature}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-grid">
          <div className="faq-item">
            <h4>Can I upgrade my plan anytime?</h4>
            <p>Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.</p>
          </div>

          <div className="faq-item">
            <h4>Is there a free trial?</h4>
            <p>Yes, Professional plan comes with 14 days free trial. No credit card required.</p>
          </div>

          <div className="faq-item">
            <h4>What payment methods do you accept?</h4>
            <p>We accept credit cards, PayPal, and cryptocurrency (Ethereum, Bitcoin).</p>
          </div>

          <div className="faq-item">
            <h4>Can I cancel anytime?</h4>
            <p>Yes, cancel your subscription anytime. You'll have access until the end of your billing period.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <h2>Ready to start your NFT journey?</h2>
        <p>Join thousands of creators and collectors on NFTme</p>
        <button className="cta-button">Get Started Now</button>
      </section>
    </div>
  );
};

export default Pricing;
