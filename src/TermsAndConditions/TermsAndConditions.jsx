import "./TermsAndConditions.css";
import ScrollToTopButton from '../components/ScrollToTopButton';

function TermsAndConditions() {
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      const offsetTop = section.offsetTop - 100; // Offset for navbar
      window.scrollTo({ top: offsetTop, behavior: "smooth" });
    }
  };

  return (
    <div className="legal-page">
      <div className="legal-card">

        {/* HEADER */}
        <h1 className="terms-h1">Terms and Conditions</h1>
        <p className="last-updated"></p>

        {/* AGREEMENT */}
        <section id="agreement" className="legal-section">
          <h2 className="terms-h2">AGREEMENT TO OUR LEGAL TERMS</h2>

          <p className="terms-p">
            We are <strong>Snatcho LLP</strong> ("Company", "we", "us", or "our"),
            a company registered in India at Flat No. 304, G/3 Building,
            Suryakiran Chs Ltd, Mira Road, Thane – 401107.
          </p>

          <p className="terms-p">
          We operate the website{" "}
          <a
          href="https://www.snatchoindia.com"
          target="_blank"
          rel="noopener noreferrer"
          >
          <strong>https://www.snatchoindia.com</strong>
          </a>
          , the Snatcho mobile application, and other related services
          (collectively, the “Services”).
          </p>


          <p className="terms-p">
            Welcome to Snatcho. Snatcho is a technology platform that provides
            AI-driven product discovery, price comparison, deal aggregation,
            and shopping assistance.
          </p>

          <p className="terms-p">
            These Legal Terms constitute a legally binding agreement between
            you and Snatcho LLP. If you do not agree, you must discontinue use
            immediately.
          </p>
        </section>

        {/* TABLE OF CONTENTS */}
        <section className="toc legal-section">
  <h2 className="terms-h2">TABLE OF CONTENTS</h2>
  <ul>
    <li onClick={() => scrollToSection("services")}>1. Our Services</li>
    <li onClick={() => scrollToSection("ip")}>2. Intellectual Property Rights</li>
    <li onClick={() => scrollToSection("user-representations")}>3. User Representations</li>
    <li onClick={() => scrollToSection("user-registration")}>4. User Registration</li>
    <li onClick={() => scrollToSection("products")}>5. Products</li>
    <li onClick={() => scrollToSection("payments")}>6. Purchases and Payment</li>
    <li onClick={() => scrollToSection("subscriptions")}>7. Subscriptions</li>
    <li onClick={() => scrollToSection("refunds")}>8. Refunds Policy</li>
    <li onClick={() => scrollToSection("prohibited")}>9. Prohibited Activities</li>
    <li onClick={() => scrollToSection("ugc")}>10. User Generated Contributions</li>
    <li onClick={() => scrollToSection("contribution-license")}>11. Contribution Licence</li>
    <li onClick={() => scrollToSection("reviews")}>12. Guidelines for Reviews</li>
    <li onClick={() => scrollToSection("mobile-license")}>13. Mobile Application Licence</li>
    <li onClick={() => scrollToSection("third-party")}>14. Third-Party Websites and Content</li>
    <li onClick={() => scrollToSection("advertisers")}>15. Advertisers</li>
    <li onClick={() => scrollToSection("services-management")}>16. Services Management</li>
    <li onClick={() => scrollToSection("privacy")}>17. Privacy Policy</li>
    <li onClick={() => scrollToSection("copyright")}>18. Copyright Infringements</li>
    <li onClick={() => scrollToSection("termination")}>19. Term and Termination</li>
    <li onClick={() => scrollToSection("modifications")}>20. Modifications and Interruptions</li>
    <li onClick={() => scrollToSection("governing-law")}>21. Governing Law</li>
    <li onClick={() => scrollToSection("dispute")}>22. Dispute Resolution</li>
    <li onClick={() => scrollToSection("corrections")}>23. Corrections</li>
    <li onClick={() => scrollToSection("disclaimer")}>24. Disclaimer</li>
    <li onClick={() => scrollToSection("liability")}>25. Limitations of Liability</li>
    <li onClick={() => scrollToSection("indemnification")}>26. Indemnification</li>
    <li onClick={() => scrollToSection("user-data")}>27. User Data</li>
    <li onClick={() => scrollToSection("electronic")}>
      28. Electronic Communications, Transactions, and Signatures
    </li>
    <li onClick={() => scrollToSection("inter")}>29. Intermediary Safe Harbour</li>
    <li onClick={() => scrollToSection("misc")}>30. Miscellaneous</li>
    <li onClick={() => scrollToSection("contact")}>31. Contact us</li>
  </ul>
</section>


        {/* SAMPLE SECTIONS (you’ll add content later) */}
        <section id="services" className="legal-section">
  <h2 className="terms-h2">1. OUR SERVICES</h2>
  <p className="terms-p">
    The information provided when using the Services is not intended for
    distribution to or use by any person or entity in any jurisdiction or
    country where such distribution or use would be contrary to law or
    regulation or which would subject us to any registration requirement.
  </p>
  <p className="terms-p">
    Accordingly, those persons who choose to access the Services from other
    locations do so on their own initiative and are solely responsible for
    compliance with local laws.
  </p>
  <p className="terms-p">
    AI-generated insights and recommendations are assistive in nature and do
    not constitute financial, legal, or professional advice.
  </p>
</section>

<section id="ip" className="legal-section">
      <h2 className="terms-h2">2. INTELLECTUAL PROPERTY RIGHTS</h2>

      <h3 className="terms-h3">Our intellectual property</h3>
      <br />

      <p className="terms-p">
        We are the owner or the licensee of all intellectual property rights in
        our Services, including all source code, databases, functionality,
        software, website designs, audio, video, text, photographs, and graphics
        in the Services (collectively, the &apos;Content&apos;), as well as the
        trademarks, service marks, and logos contained therein (the
        &apos;Marks&apos;).
      </p>

      <p className="terms-p">
        Our Content and Marks are protected by copyright and trademark laws (and
        various other intellectual property rights and unfair competition laws)
        and treaties around the world.
      </p>

      <p className="terms-p">
        The Content and Marks are provided in or through the Services
        &apos;AS IS&apos; for your personal, non-commercial use only.
      </p>

      <h3 className="terms-h3">Your use of our Services</h3>
      <br />

      <p className="terms-p">
        Subject to your compliance with these Legal Terms, including the
        &apos;PROHIBITED ACTIVITIES&apos; section below, we grant you a
        non-exclusive, non-transferable, revocable licence to:
      </p>

      <ul>
        <li>access the Services; and</li>
        <li>
          download or print a copy of any portion of the Content to which you
          have properly gained access,
        </li>
      </ul>

      <p className="terms-p">
        solely for your personal, non-commercial use.
      </p>

      <p className="terms-p">
        Except as set out in this section or elsewhere in our Legal Terms, no
        part of the Services and no Content or Marks may be copied, reproduced,
        aggregated, republished, uploaded, posted, publicly displayed, encoded,
        translated, transmitted, distributed, sold, licensed, or otherwise
        exploited for any commercial purpose whatsoever, without our express
        prior written permission.
      </p>

      <p className="terms-p">
        If you wish to make any use of the Services, Content, or Marks other than
        as set out in this section or elsewhere in our Legal Terms, please
        address your request to:{" "}
        <strong>snatcholabs@snatchoindia.com</strong>.
      </p>

      <p className="terms-p">
        If we ever grant you permission to post, reproduce, or publicly display
        any part of our Services or Content, you must identify us as the owners
        or licensors of the Services, Content, or Marks and ensure that any
        copyright or proprietary notice appears or is visible.
      </p>

      <p className="terms-p">
        We reserve all rights not expressly granted to you in and to the
        Services, Content, and Marks.
      </p>

      <p className="terms-p">
        Any breach of these Intellectual Property Rights will constitute a
        material breach of our Legal Terms and your right to use our Services
        will terminate immediately.
      </p>

      <h3 className="terms-h3">Your submissions and contributions</h3>
      <br />

      <p className="terms-p">
        Please review this section and the &apos;PROHIBITED ACTIVITIES&apos;
        section carefully prior to using our Services to understand the rights
        you give us and the obligations you have when you post or upload any
        content.
      </p>

      <p className="terms-p">
        <strong>Submissions:</strong> By directly sending us any question,
        comment, suggestion, idea, feedback, or other information about the
        Services (&apos;Submissions&apos;), you agree to assign to us all
        intellectual property rights in such Submission.
      </p>

      <p className="terms-p">
        We shall own such Submissions and be entitled to their unrestricted use
        and dissemination for any lawful purpose, commercial or otherwise,
        without acknowledgment or compensation to you.
      </p>

      <p className="terms-p">
        <strong>Contributions:</strong> The Services may invite you to chat,
        contribute to, or participate in blogs, message boards, online forums,
        and other functionality during which you may create, submit, post,
        display, transmit, publish, distribute, or broadcast content and
        materials (&apos;Contributions&apos;).
      </p>

      <p className="terms-p">
        Any Submission that is publicly posted shall also be treated as a
        Contribution.
      </p>

      <p className="terms-p">
        You understand that Contributions may be viewable by other users of the
        Services and possibly through third-party websites.
      </p>

      <p className="terms-p">
        When you post Contributions, you grant us an unrestricted, unlimited,
        irrevocable, perpetual, non-exclusive, transferable, royalty-free,
        fully-paid, worldwide right and licence to use, copy, reproduce,
        distribute, sell, resell, publish, broadcast, retitle, store, publicly
        perform, publicly display, reformat, translate, excerpt (in whole or in
        part), and exploit your Contributions for any purpose.
      </p>

      <p className="terms-p">
        This licence includes our use of your name, company name, trademarks,
        service marks, trade names, logos, and personal and commercial images
        you provide.
      </p>

      <p className="terms-p">
        <strong>You are responsible for what you post or upload.</strong> You
        confirm that your Submissions and Contributions are lawful, original,
        non-confidential, and do not violate any third-party rights or
        applicable laws.
      </p>

      <p className="terms-p">
        You agree to reimburse us for any losses we may suffer due to your
        breach of this section, third-party intellectual property rights, or
        applicable law.
      </p>

      <p className="terms-p">
        We may remove or edit your Content at any time without notice if it is
        deemed harmful or in breach of these Legal Terms and may suspend or
        disable your account.
      </p>

      <h3 className="terms-h3">Copyright infringement</h3>
      <br />

      <p className="terms-p">
        We respect the intellectual property rights of others. If you believe
        that any material available on or through the Services infringes upon
        any copyright you own or control, please refer to the
        &apos;COPYRIGHT INFRINGEMENTS&apos; section below.
      </p>
    </section>

<section id="user-representations" className="legal-section">
  <h2 className="terms-h2">3. USER REPRESENTATIONS</h2>

  <p className="terms-p">
    By using the Services, you represent and warrant that:
  </p>

  <ul>
    <li>
      all registration information you submit will be true, accurate, current,
      and complete;
    </li>
    <li>
      you will maintain the accuracy of such information and promptly update
      such registration information as necessary;
    </li>
    <li>
      you have the legal capacity and you agree to comply with these Legal
      Terms;
    </li>
    <li>
      you are not under the age of 1;
    </li>
    <li>
      you are not a minor in the jurisdiction in which you reside, or if a
      minor, you have received parental permission to use the Services;
    </li>
    <li>
      you will not access the Services through automated or non-human means,
      whether through a bot, script, or otherwise;
    </li>
    <li>
      you will not use the Services for any illegal or unauthorised purpose;
      and
    </li>
    <li>
      your use of the Services will not violate any applicable law or
      regulation.
    </li>
  </ul>

  <p className="terms-p">
    If you provide any information that is untrue, inaccurate, not current, or
    incomplete, we have the right to suspend or terminate your account and
    refuse any and all current or future use of the Services (or any portion
    thereof).
  </p>
</section>


<section id="user-registration" className="legal-section">
  <h2 className="terms-h2">4. USER REGISTRATION</h2>
  <p className="terms-p">
    You may be required to register to use the Services. You agree to keep your password confidential and will be responsible for all use of your account and password. We reserve the right to remove, reclaim, or change a username you select if we determine, in our sole discretion, that such username is inappropriate, obscene, or otherwise objectionable.
  </p>
</section>

<section id="products" className="legal-section">
  <h2 className="terms-h2">5. MARKETPLACE DISCLAIMER</h2>
  <p className="terms-p">
    Snatcho does not sell, stock, or ship products. All products, prices, availability, and transactions are offered and fulfilled by third-party sellers or platforms. Snatcho acts solely as a technology and discovery platform facilitating redirection.
  </p>
  <p className="terms-p">
    All products are subject to availability. We reserve the right to discontinue any products at any time for any reason. Prices for all products are subject to change.
  </p>
</section>

<section id="payments" className="legal-section">
  <h2 className="terms-h2">6. PURCHASES AND PAYMENT</h2>

  <p className="terms-p">We accept the following forms of payment:</p>

  <ul>
    <li>Visa</li>
    <li>Mastercard</li>
    <li>UPI</li>
  </ul>

  <p className="terms-p">
    Any payments for third-party products are processed directly by the
    respective third-party platforms. Snatcho does not process or store
    payment information for such transactions.
  </p>

  <p className="terms-p">
    Payments collected by Snatcho, if any, relate only to subscriptions,
    premium services, or platform features.
  </p>

  <p className="terms-p">
    Snatcho does not store debit or credit card details. All payment
    information is handled by PCI-DSS compliant third-party gateways.
  </p>
</section>


<section id="subscriptions" className="legal-section">
  <h2 className="terms-h2">7. SUBSCRIPTIONS</h2>

  <h3 className="terms-h3">Billing and Renewal</h3>
  <br />
  <p className="terms-p">
    Your subscription will continue and automatically renew unless cancelled.
    You consent to our charging your payment method on a recurring basis
    without requiring your prior approval for each recurring charge, until
    such time as you cancel the applicable order.
  </p>

  <p className="terms-p">
    The length of your billing cycle will depend on the type of subscription
    plan you choose when you subscribed to the Services.
  </p>

  <h3 className="terms-h3">Free Trial</h3>
  <br />
  <p className="terms-p">
    We offer a 30-day free trial to new users who register with the Services.
    The account will be charged according to the user's chosen subscription
    at the end of the free trial.
  </p>

  <h3 className="terms-h3">Cancellation</h3>
  <br />
  <p className="terms-p">
    You can cancel your subscription at any time by logging into your account.
    Your cancellation will take effect at the end of the current paid term.
  </p>

  <p className="terms-p">
    If you have any questions or are unsatisfied with our Services, please
    email us at <strong>snatcholabs@snatchoindia.com</strong>.
  </p>

  <h3 className="terms-h3">Fee Changes</h3>
  <br />
  <p className="terms-p">
    We may, from time to time, make changes to the subscription fee and will
    communicate any price changes to you in accordance with applicable law.
  </p>
</section>


<section id="refunds" className="legal-section">
  <h2 className="terms-h2">8. REFUNDS POLICY</h2>
  <p className="terms-p">
    Refunds, if applicable, are governed by the specific subscription or service terms disclosed at the time of purchase.
  </p>
</section>

<section id="prohibited" className="legal-section">
  <h2 className="terms-h2">9. PROHIBITED ACTIVITIES</h2>

  <p className="terms-p">
    You may not access or use the Services for any purpose other than that for
    which we make the Services available. The Services may not be used in
    connection with any commercial endeavours except those that are
    specifically endorsed or approved by us.
  </p>

  <p className="terms-p">As a user of the Services, you agree not to:</p>

  <ul>
    <li>
      systematically retrieve data or other content from the Services to
      create or compile, directly or indirectly, a collection, compilation,
      database, or directory without written permission from us;
    </li>
    <li>
      trick, defraud, or mislead us and other users, especially in any attempt
      to learn sensitive account information such as user passwords;
    </li>
    <li>
      circumvent, disable, or otherwise interfere with security-related
      features of the Services, including features that prevent or restrict
      the use or copying of any Content or enforce limitations on the use of
      the Services and/or the Content contained therein;
    </li>
    <li>
      disparage, tarnish, or otherwise harm, in our opinion, us and/or the
      Services;
    </li>
    <li>
      use any information obtained from the Services in order to harass,
      abuse, or harm another person;
    </li>
    <li>
      make improper use of our support services or submit false reports of
      abuse or misconduct;
    </li>
    <li>
      use the Services in a manner inconsistent with any applicable laws or
      regulations;
    </li>
    <li>
      engage in unauthorised framing of or linking to the Services;
    </li>
    <li>
      upload or transmit (or attempt to upload or to transmit) viruses,
      Trojan horses, or other material, including excessive use of capital
      letters and spamming (continuous posting of repetitive text), that
      interferes with any party’s uninterrupted use and enjoyment of the
      Services or modifies, impairs, disrupts, alters, or interferes with the
      use, features, functions, operation, or maintenance of the Services;
    </li>
    <li>
      engage in any automated use of the system, such as using scripts to send
      comments or messages, or using any data mining, robots, or similar data
      gathering and extraction tools;
    </li>
    <li>
      delete the copyright or other proprietary rights notice from any
      Content;
    </li>
    <li>
      attempt to impersonate another user or person or use the username of
      another user;
    </li>
    <li>
      upload or transmit (or attempt to upload or to transmit) any material
      that acts as a passive or active information collection or transmission
      mechanism, including without limitation, clear graphics interchange
      formats ("gifs"), 1×1 pixels, web bugs, cookies, or other similar devices
      (sometimes referred to as "spyware" or "passive collection mechanisms"
      or "pcms");
    </li>
    <li>
      interfere with, disrupt, or create an undue burden on the Services or
      the networks or services connected to the Services;
    </li>
    <li>
      harass, annoy, intimidate, or threaten any of our employees or agents
      engaged in providing any portion of the Services to you;
    </li>
    <li>
      attempt to bypass any measures of the Services designed to prevent or
      restrict access to the Services, or any portion of the Services;
    </li>
    <li>
      copy or adapt the Services&apos; software, including but not limited to
      Flash, PHP, HTML, JavaScript, or other code;
    </li>
    <li>
      except as permitted by applicable law, decipher, decompile,
      disassemble, or reverse engineer any of the software comprising or in
      any way making up a part of the Services;
    </li>
    <li>
      except as may be the result of standard search engine or Internet
      browser usage, use, launch, develop, or distribute any automated
      system, including without limitation, any spider, robot, cheat utility,
      scraper, or offline reader that accesses the Services, or use or launch
      any unauthorised script or other software;
    </li>
    <li>
      use a buying agent or purchasing agent to make purchases on the
      Services;
    </li>
    <li>
      make any unauthorised use of the Services, including collecting
      usernames and/or email addresses of users by electronic or other means
      for the purpose of sending unsolicited email, or creating user accounts
      by automated means or under false pretences;
    </li>
    <li>
      use the Services as part of any effort to compete with us or otherwise
      use the Services and/or the Content for any revenue-generating endeavour
      or commercial enterprise;
    </li>
    <li>
      sell or otherwise transfer your profile;
    </li>
    <li>
      use the Services to advertise or offer to sell goods and services.
    </li>
  </ul>
</section>


<section id="ugc" className="legal-section">
  <h2 className="terms-h2">10. USER GENERATED CONTRIBUTIONS</h2>

  <p className="terms-p">
    The Services may invite you to chat, contribute to, or participate in
    blogs, message boards, online forums, and other functionality, and may
    provide you with the opportunity to create, submit, post, display,
    transmit, perform, publish, distribute, or broadcast content and
    materials to us or on the Services, including but not limited to text,
    writings, video, audio, photographs, graphics, comments, suggestions,
    personal information, or other material (collectively,
    &apos;Contributions&apos;).
  </p>

  <p className="terms-p">
    Contributions may be viewable by other users of the Services and through
    third-party websites. As such, any Contributions you transmit may be
    treated as non-confidential and non-proprietary.
  </p>

  <p className="terms-p">
    When you create or make available any Contributions, you thereby
    represent and warrant that:
  </p>

  <ul>
    <li>
      the creation, distribution, transmission, public display, or
      performance, and the accessing, downloading, or copying of your
      Contributions do not and will not infringe the proprietary rights,
      including but not limited to copyright, patent, trademark, trade
      secret, or moral rights of any third party;
    </li>
    <li>
      you are the creator and owner of or have the necessary licences,
      rights, consents, releases, and permissions to use and to authorise
      us, the Services, and other users of the Services to use your
      Contributions in any manner contemplated by the Services and these
      Legal Terms;
    </li>
    <li>
      you have the written consent, release, and/or permission of each and
      every identifiable individual person in your Contributions to use
      the name or likeness of each and every such identifiable individual
      person to enable inclusion and use of your Contributions in any
      manner contemplated by the Services and these Legal Terms;
    </li>
    <li>
      your Contributions are not false, inaccurate, or misleading;
    </li>
    <li>
      your Contributions are not unsolicited or unauthorised advertising,
      promotional materials, pyramid schemes, chain letters, spam, mass
      mailings, or other forms of solicitation;
    </li>
    <li>
      your Contributions are not obscene, lewd, lascivious, filthy,
      violent, harassing, libellous, slanderous, or otherwise objectionable
      (as determined by us);
    </li>
    <li>
      your Contributions do not ridicule, mock, disparage, intimidate, or
      abuse anyone;
    </li>
    <li>
      your Contributions are not used to harass or threaten (in the legal
      sense of those terms) any other person or to promote violence against
      a specific person or class of people;
    </li>
    <li>
      your Contributions do not violate any applicable law, regulation, or
      rule;
    </li>
    <li>
      your Contributions do not violate the privacy or publicity rights of
      any third party;
    </li>
    <li>
      your Contributions do not violate any applicable law concerning child
      pornography, or otherwise intended to protect the health or
      well-being of minors;
    </li>
    <li>
      your Contributions do not include any offensive comments that are
      connected to race, national origin, gender, sexual preference, or
      physical handicap;
    </li>
    <li>
      your Contributions do not otherwise violate, or link to material that
      violates, any provision of these Legal Terms or any applicable law or
      regulation.
    </li>
  </ul>

  <p className="terms-p">
    Any use of the Services in violation of the foregoing violates these
    Legal Terms and may result in, among other things, termination or
    suspension of your rights to use the Services.
  </p>
</section>


<section id="contribution-license" className="legal-section">
  <h2 className="terms-h2">11. CONTRIBUTION LICENCE</h2>

  <p className="terms-p">
    By posting your Contributions to any part of the Services, you
    automatically grant, and you represent and warrant that you have the
    right to grant, to us an unrestricted, unlimited, irrevocable, perpetual,
    non-exclusive, transferable, royalty-free, fully-paid, worldwide right,
    and licence to host, use, copy, reproduce, disclose, sell, resell,
    publish, broadcast, retitle, archive, store, cache, publicly perform,
    publicly display, reformat, translate, transmit, excerpt (in whole or in
    part), and distribute such Contributions (including, without limitation,
    your image and voice) for any purpose, commercial, advertising, or
    otherwise.
  </p>

  <p className="terms-p">
    This licence includes the right to prepare derivative works of, or
    incorporate into other works, such Contributions, and to grant and
    authorise sublicences of the foregoing. The use and distribution may
    occur in any media formats and through any media channels.
  </p>

  <p className="terms-p">
    This licence will apply to any form, media, or technology now known or
    hereafter developed, and includes our use of your name, company name, and
    franchise name, as applicable, and any of the trademarks, service marks,
    trade names, logos, and personal and commercial images you provide.
  </p>

  <p className="terms-p">
    You waive all moral rights in your Contributions, and you warrant that
    moral rights have not otherwise been asserted in your Contributions.
  </p>

  <p className="terms-p">
    We do not assert any ownership over your Contributions. You retain full
    ownership of all of your Contributions and any intellectual property
    rights or other proprietary rights associated with your Contributions.
  </p>

  <p className="terms-p">
    We are not liable for any statements or representations in your
    Contributions provided by you in any area on the Services. You are solely
    responsible for your Contributions to the Services and you expressly
    agree to exonerate us from any and all responsibility and to refrain from
    any legal action against us regarding your Contributions.
  </p>

  <p className="terms-p">
    We have the right, in our sole and absolute discretion, to edit, redact,
    or otherwise change any Contributions; to re-categorise any Contributions
    to place them in more appropriate locations on the Services; and to
    pre-screen or delete any Contributions at any time and for any reason,
    without notice. We have no obligation to monitor your Contributions.
  </p>
</section>


<section id="reviews" className="legal-section">
  <h2 className="terms-h2">12. GUIDELINES FOR REVIEWS</h2>

  <p className="terms-p">
    We may provide you areas on the Services to leave reviews or ratings.
    When posting a review, you must comply with the following criteria:
  </p>

  <ul>
    <li>
      you should have firsthand experience with the person or entity being
      reviewed;
    </li>
    <li>
      your reviews should not contain offensive profanity, or abusive,
      racist, offensive, or hateful language;
    </li>
    <li>
      your reviews should not contain discriminatory references based on
      religion, race, gender, national origin, age, marital status, sexual
      orientation, or disability;
    </li>
    <li>
      your reviews should not contain references to illegal activity;
    </li>
    <li>
      you should not be affiliated with competitors if posting negative
      reviews;
    </li>
    <li>
      you should not make any conclusions as to the legality of conduct;
    </li>
    <li>
      you may not post any false or misleading statements; and
    </li>
    <li>
      you may not organise a campaign encouraging others to post reviews,
      whether positive or negative.
    </li>
  </ul>

  <p className="terms-p">
    We may accept, reject, or remove reviews in our sole discretion. We have
    absolutely no obligation to screen reviews or to delete reviews, even if
    anyone considers reviews objectionable or inaccurate.
  </p>

  <p className="terms-p">
    Reviews are not endorsed by us and do not necessarily represent our
    opinions or the views of any of our affiliates or partners. We do not
    assume liability for any review or for any claims, liabilities, or losses
    resulting from any review.
  </p>

  <p className="terms-p">
    By posting a review, you hereby grant to us a perpetual, non-exclusive,
    worldwide, royalty-free, fully paid, assignable, and sublicensable right
    and licence to reproduce, modify, translate, transmit by any means,
    display, perform, and/or distribute all content relating to review.
  </p>
</section>


<section id="mobile-license" className="legal-section">
  <h2 className="terms-h2">13. MOBILE APPLICATION LICENCE</h2>

  <h3 className="terms-h3">Use Licence</h3>
  <br />
  <p className="terms-p">
    If you access the Services via the App, then we grant you a revocable,
    non-exclusive, non-transferable, limited right to install and use the App
    on wireless electronic devices owned or controlled by you, and to access
    and use the App on such devices strictly in accordance with the terms and
    conditions of this mobile application licence contained in these Legal
    Terms.
  </p>

  <p className="terms-p">You shall not:</p>

  <ul>
    <li>
      except as permitted by applicable law, decompile, reverse engineer,
      disassemble, attempt to derive the source code of, or decrypt the App;
    </li>
    <li>
      make any modification, adaptation, improvement, enhancement,
      translation, or derivative work from the App;
    </li>
    <li>
      violate any applicable laws, rules, or regulations in connection with
      your access or use of the App;
    </li>
    <li>
      use the App for any revenue-generating endeavour, commercial enterprise,
      or other purpose for which it is not designed or intended;
    </li>
    <li>
      make the App available over a network or other environment permitting
      access or use by multiple devices or users at the same time;
    </li>
    <li>
      use the App for creating a product, service, or software that is,
      directly or indirectly, competitive with or in any way a substitute
      for the App;
    </li>
    <li>
      use the App to send automated queries to any website or to send any
      unsolicited commercial email; or
    </li>
    <li>
      use any proprietary information or any of our interfaces or our other
      intellectual property in the design, development, manufacture,
      licensing, or distribution of any applications, accessories, or
      devices for use with the App.
    </li>
  </ul>
      <br />
  <h3 className="terms-h3">Apple and Android Devices</h3>
      <br />
  <p className="terms-p">
    The following terms apply when you use the App obtained from either the
    Apple Store or Google Play (each an &apos;App Distributor&apos;) to access
    the Services:
  </p>

  <ul>
    <li>
      the licence granted to you for our App is limited to a non-transferable
      licence to use the application on a device that utilises the Apple iOS
      or Android operating systems, as applicable, and in accordance with the
      usage rules set forth in the applicable App Distributor’s terms of
      service;
    </li>
    <li>
      we are responsible for providing any maintenance and support services
      with respect to the App as specified in these Legal Terms or as otherwise
      required under applicable law, and you acknowledge that each App
      Distributor has no obligation whatsoever to furnish any maintenance and
      support services with respect to the App;
    </li>
    <li>
      in the event of any failure of the App to conform to any applicable
      warranty, you may notify the applicable App Distributor, and the App
      Distributor may refund the purchase price, if any, paid for the App, and
      to the maximum extent permitted by applicable law, the App Distributor
      will have no other warranty obligation whatsoever with respect to the
      App;
    </li>
    <li>
      you represent and warrant that you are not located in a country that is
      subject to a US government embargo or designated as a
      &apos;terrorist supporting&apos; country, and that you are not listed on
      any US government list of prohibited or restricted parties;
    </li>
    <li>
      you must comply with applicable third-party terms of agreement when
      using the App; and
    </li>
    <li>
      you acknowledge and agree that the App Distributors are third-party
      beneficiaries of these Legal Terms and have the right to enforce them
      against you.
    </li>
  </ul>
</section>


<section id="third-party" className="legal-section">
  <h2 className="terms-h2">14. THIRD-PARTY WEBSITES AND CONTENT</h2>

  <p className="terms-p">
    The Services may contain (or you may be sent via the Site or App) links to
    other websites (&apos;Third-Party Websites&apos;) as well as articles,
    photographs, text, graphics, pictures, designs, music, sound, video,
    information, applications, software, and other content or items belonging
    to or originating from third parties (&apos;Third-Party Content&apos;).
  </p>

  <p className="terms-p">
    Such Third-Party Websites and Third-Party Content are not investigated,
    monitored, or checked for accuracy, appropriateness, or completeness by
    us, and we are not responsible for any Third-Party Websites accessed
    through the Services or any Third-Party Content posted on, available
    through, or installed from the Services, including the content, accuracy,
    offensiveness, opinions, reliability, privacy practices, or other policies
    of or contained in the Third-Party Websites or the Third-Party Content.
  </p>

  <p className="terms-p">
    Inclusion of, linking to, or permitting the use or installation of any
    Third-Party Websites or any Third-Party Content does not imply approval or
    endorsement thereof by us.
  </p>

  <p className="terms-p">
    If you decide to leave the Services and access the Third-Party Websites or
    to use or install any Third-Party Content, you do so at your own risk, and
    you should be aware these Legal Terms no longer govern.
  </p>

  <p className="terms-p">
    You should review the applicable terms and policies, including privacy and
    data gathering practices, of any website to which you navigate from the
    Services or relating to any applications you use or install from the
    Services.
  </p>

  <p className="terms-p">
    Any purchases you make through Third-Party Websites will be through other
    websites and from other companies, and we take no responsibility
    whatsoever in relation to such purchases which are exclusively between
    you and the applicable third party.
  </p>

  <p className="terms-p">
    You agree and acknowledge that we do not endorse the products or services
    offered on Third-Party Websites and you shall hold us blameless from any
    harm caused by your purchase of such products or services.
  </p>

  <p className="terms-p">
    Additionally, you shall hold us blameless from any losses sustained by you
    or harm caused to you relating to or resulting in any way from any
    Third-Party Content or any contact with Third-Party Websites.
  </p>
</section>


<section id="advertisers" className="legal-section">
  <h2 className="terms-h2">15. ADVERTISERS</h2>
  <p className="terms-p">
    We allow advertisers to display their advertisements and other information in certain areas of the Services, such as sidebar advertisements or banner advertisements. We simply provide the space to place such advertisements, and we have no other relationship with advertisers.
  </p>
</section>

<section id="services-management" className="legal-section">
  <h2 className="terms-h2">16. SERVICES MANAGEMENT</h2>

  <p className="terms-p">
    We reserve the right, but not the obligation, to:
  </p>

  <ul>
    <li>
      monitor the Services for violations of these Legal Terms;
    </li>
    <li>
      take appropriate legal action against anyone who, in our sole
      discretion, violates the law or these Legal Terms, including without
      limitation, reporting such user to law enforcement authorities;
    </li>
    <li>
      in our sole discretion and without limitation, refuse, restrict access
      to, limit the availability of, or disable (to the extent
      technologically feasible) any of your Contributions or any portion
      thereof;
    </li>
    <li>
      in our sole discretion and without limitation, notice, or liability,
      remove from the Services or otherwise disable all files and content
      that are excessive in size or are in any way burdensome to our systems;
    </li>
    <li>
      otherwise manage the Services in a manner designed to protect our
      rights and property and to facilitate the proper functioning of the
      Services.
    </li>
  </ul>
</section>


<section id="privacy" className="legal-section">
  <h2 className="terms-h2">17. PRIVACY POLICY</h2>

  <p className="terms-p">
    We care about data privacy and security. By using the Services, you agree
    to be bound by our Privacy Policy posted on the Services, which is
    incorporated into these Legal Terms.
  </p>

  <p className="terms-p">
    Please be advised the Services are hosted in India. If you access the
    Services from any other region of the world with laws or other
    requirements governing personal data collection, use, or disclosure
    that differ from applicable laws in India, then through your continued
    use of the Services, you are transferring your data to India, and you
    expressly consent to have your data transferred to and processed in
    India.
  </p>

  <p className="terms-p">
    For a detailed privacy policy refer to our privacy policy at:&nbsp;
    <a
      href="https://www.snatchoindia.com/privacy-policy"
      target="_blank"
      rel="noopener noreferrer"
    >
      snatchoindia.com/privacy-policy
    </a>
  </p>
</section>

<section id="copyright" className="legal-section">
  <h2 className="terms-h2">18. COPYRIGHT INFRINGEMENTS</h2>

  <p className="terms-p">
    We respect the intellectual property rights of others. If you believe that
    any material available on or through the Services infringes upon any
    copyright you own or control, please immediately notify us using the
    contact information provided below (a &apos;Notification&apos;).
  </p>

  <p className="terms-p">
    A copy of your Notification will be sent to the person who posted or
    stored the material addressed in the Notification.
  </p>

  <p className="terms-p">
    Please be advised that pursuant to applicable law you may be held liable
    for damages if you make material misrepresentations in a Notification.
    Thus, if you are not sure that material located on or linked to by the
    Services infringes your copyright, you should consider first contacting
    an attorney.
  </p>
</section>

<section id="termination" className="legal-section">
  <h2 className="terms-h2">19. TERM AND TERMINATION</h2>

  <p className="terms-p">
    These Legal Terms shall remain in full force and effect while you use the
    Services. WITHOUT LIMITING ANY OTHER PROVISION OF THESE LEGAL TERMS, WE
    RESERVE THE RIGHT TO, IN OUR SOLE DISCRETION AND WITHOUT NOTICE OR
    LIABILITY, DENY ACCESS TO AND USE OF THE SERVICES (INCLUDING BLOCKING
    CERTAIN IP ADDRESSES), TO ANY PERSON FOR ANY REASON OR FOR NO REASON,
    INCLUDING WITHOUT LIMITATION FOR BREACH OF ANY REPRESENTATION, WARRANTY,
    OR COVENANT CONTAINED IN THESE LEGAL TERMS OR OF ANY APPLICABLE LAW OR
    REGULATION.
  </p>

  <p className="terms-p">
    WE MAY TERMINATE YOUR USE OR PARTICIPATION IN THE SERVICES OR DELETE YOUR
    ACCOUNT AND ANY CONTENT OR INFORMATION THAT YOU POSTED AT ANY TIME,
    WITHOUT WARNING, IN OUR SOLE DISCRETION.
  </p>

  <p className="terms-p">
    If we terminate or suspend your account for any reason, you are
    prohibited from registering and creating a new account under your name,
    a fake or borrowed name, or the name of any third party, even if you may
    be acting on behalf of the third party.
  </p>

  <p className="terms-p">
    In addition to terminating or suspending your account, we reserve the
    right to take appropriate legal action, including without limitation
    pursuing civil, criminal, and injunctive redress.
  </p>
</section>

<section id="modifications" className="legal-section">
  <h2 className="terms-h2">20. MODIFICATIONS AND INTERRUPTIONS</h2>

  <p className="terms-p">
    We reserve the right to change, modify, or remove the contents of the
    Services at any time or for any reason at our sole discretion without
    notice. However, we have no obligation to update any information on our
    Services.
  </p>

  <p className="terms-p">
    We also reserve the right to modify or discontinue all or part of the
    Services without notice at any time. We will not be liable to you or any
    third party for any modification, price change, suspension, or
    discontinuance of the Services.
  </p>

  <p className="terms-p">
    We cannot guarantee the Services will be available at all times. We may
    experience hardware, software, or other problems or need to perform
    maintenance related to the Services, resulting in interruptions, delays,
    or errors.
  </p>

  <p className="terms-p">
    We reserve the right to change, revise, update, suspend, discontinue, or
    otherwise modify the Services at any time or for any reason without notice
    to you.
  </p>

  <p className="terms-p">
    You agree that we have no liability whatsoever for any loss, damage, or
    inconvenience caused by your inability to access or use the Services
    during any downtime or discontinuance of the Services.
  </p>

  <p className="terms-p">
    Nothing in these Legal Terms will be construed to obligate us to maintain
    and support the Services or to supply any corrections, updates, or
    releases in connection therewith.
  </p>
</section>


<section id="governing-law" className="legal-section">
  <h2 className="terms-h2">21. GOVERNING LAW</h2>

  <p className="terms-p">
    These Legal Terms shall be governed by and defined following the laws of
    India. Snatcho LLP and yourself irrevocably consent that the Courts of
    Mumbai, Maharashtra, India shall have exclusive jurisdiction to resolve
    any dispute which may arise in connection with these Legal Terms.
  </p>
</section>


<section id="dispute" className="legal-section">
  <h2 className="terms-h2">22. DISPUTE RESOLUTION</h2>

  <p className="terms-p">
    You agree to irrevocably submit all disputes related to these Legal Terms
    or the legal relationship established by these Legal Terms to the
    jurisdiction of the Mumbai, Maharashtra, India courts.
  </p>

  <p className="terms-p">
    Snatcho LLP shall also maintain the right to bring proceedings as to the
    substance of the matter in the courts of the country where you reside or,
    if these Legal Terms are entered into in the course of your trade or
    profession, the state of your principal place of business.
  </p>
</section>


<section id="corrections" className="legal-section">
  <h2 className="terms-h2">23. CORRECTIONS</h2>

  <p className="terms-p">
    There may be information on the Services that contains typographical
    errors, inaccuracies, or omissions, including descriptions, pricing,
    availability, and various other information.
  </p>

  <p className="terms-p">
    We reserve the right to correct any errors, inaccuracies, or omissions
    and to change or update the information on the Services at any time,
    without prior notice.
  </p>
</section>

<section id="disclaimer" className="legal-section">
  <h2 className="terms-h2">24. DISCLAIMER</h2>

  <p className="terms-p">
    THE SERVICES ARE PROVIDED ON AN AS-IS AND AS-AVAILABLE BASIS. YOU AGREE
    THAT YOUR USE OF THE SERVICES WILL BE AT YOUR SOLE RISK.
  </p>

  <p className="terms-p">
    TO THE FULLEST EXTENT PERMITTED BY LAW, WE DISCLAIM ALL WARRANTIES,
    EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO:
  </p>

  <ul>
    <li>THE IMPLIED WARRANTIES OF MERCHANTABILITY;</li>
    <li>FITNESS FOR A PARTICULAR PURPOSE; AND</li>
    <li>NON-INFRINGEMENT.</li>
  </ul>

  <p className="terms-p">
    WE MAKE NO WARRANTIES OR REPRESENTATIONS ABOUT THE ACCURACY OR
    COMPLETENESS OF THE SERVICES&apos; CONTENT OR THE CONTENT OF ANY
    WEBSITES OR MOBILE APPLICATIONS LINKED TO THE SERVICES.
  </p>

  <p className="terms-p">WE ASSUME NO LIABILITY OR RESPONSIBILITY FOR:</p>

  <ol>
    <li>ERRORS, MISTAKES, OR INACCURACIES OF CONTENT AND MATERIALS;</li>
    <li>
      PERSONAL INJURY OR PROPERTY DAMAGE, OF ANY NATURE WHATSOEVER,
      RESULTING FROM YOUR ACCESS TO AND USE OF THE SERVICES;
    </li>
    <li>
      ANY UNAUTHORISED ACCESS TO OR USE OF OUR SECURE SERVERS AND/OR ANY AND
      ALL PERSONAL INFORMATION AND/OR FINANCIAL INFORMATION STORED THEREIN;
    </li>
    <li>
      ANY INTERRUPTION OR CESSATION OF TRANSMISSION TO OR FROM THE SERVICES;
    </li>
    <li>
      ANY BUGS, VIRUSES, TROJAN HORSES, OR THE LIKE WHICH MAY BE TRANSMITTED
      TO OR THROUGH THE SERVICES BY ANY THIRD PARTY; AND
    </li>
    <li>
      ANY ERRORS OR OMISSIONS IN ANY CONTENT AND MATERIALS OR FOR ANY LOSS OR
      DAMAGE OF ANY KIND INCURRED AS A RESULT OF THE USE OF ANY CONTENT
      POSTED, TRANSMITTED, OR OTHERWISE MADE AVAILABLE VIA THE SERVICES.
    </li>
  </ol>

  <p className="terms-p">
    WE DO NOT WARRANT, ENDORSE, GUARANTEE, OR ASSUME RESPONSIBILITY FOR ANY
    PRODUCT OR SERVICE ADVERTISED OR OFFERED BY A THIRD PARTY THROUGH THE
    SERVICES, ANY HYPERLINKED WEBSITE, OR ANY WEBSITE OR MOBILE APPLICATION
    FEATURED IN ANY BANNER OR OTHER ADVERTISING.
  </p>

  <p className="terms-p">
    WE WILL NOT BE A PARTY TO OR IN ANY WAY BE RESPONSIBLE FOR MONITORING
    ANY TRANSACTION BETWEEN YOU AND ANY THIRD-PARTY PROVIDERS OF PRODUCTS
    OR SERVICES.
  </p>

  <p className="terms-p">
    AS WITH THE PURCHASE OF A PRODUCT OR SERVICE THROUGH ANY MEDIUM OR IN
    ANY ENVIRONMENT, YOU SHOULD USE YOUR BEST JUDGEMENT AND EXERCISE
    CAUTION WHERE APPROPRIATE.
  </p>
</section>



<section id="liability" className="legal-section">
  <h2 className="terms-h2">25. LIMITATIONS OF LIABILITY</h2>

  <p className="terms-p">
    IN NO EVENT WILL WE OR OUR DIRECTORS, EMPLOYEES, OR AGENTS BE LIABLE TO
    YOU OR ANY THIRD PARTY FOR ANY DIRECT, INDIRECT, CONSEQUENTIAL,
    EXEMPLARY, INCIDENTAL, SPECIAL, OR PUNITIVE DAMAGES, INCLUDING LOST
    PROFIT, LOST REVENUE, LOSS OF DATA, OR OTHER DAMAGES ARISING FROM YOUR
    USE OF THE SERVICES, EVEN IF WE HAVE BEEN ADVISED OF THE POSSIBILITY OF
    SUCH DAMAGES.
  </p>

  <p className="terms-p">
    NOT WITHSTANDING ANYTHING TO THE CONTRARY CONTAINED HEREIN, OUR
    LIABILITY TO YOU FOR ANY CAUSE WHATSOEVER AND REGARDLESS OF THE FORM OF
    THE ACTION, WILL AT ALL TIMES BE LIMITED TO THE AMOUNT PAID, IF ANY, BY
    YOU TO US DURING THE ONE (1) MONTH PERIOD PRIOR TO ANY CAUSE OF ACTION
    ARISING.
  </p>

  <p className="terms-p">
    CERTAIN INDIAN AND INTERNATIONAL TRADE LAWS DO NOT ALLOW LIMITATIONS ON
    IMPLIED WARRANTIES OR THE EXCLUSION OR LIMITATION OF CERTAIN DAMAGES.
    IF THESE LAWS APPLY TO YOU, SOME OR ALL OF THE ABOVE DISCLAIMERS OR
    LIMITATIONS MAY NOT APPLY TO YOU, AND YOU MAY HAVE ADDITIONAL RIGHTS.
  </p>
</section>


<section id="indemnification" className="legal-section">
  <h2 className="terms-h2">26. INDEMNIFICATION</h2>

  <p className="terms-p">
    You agree to defend, indemnify, and hold us harmless, including our
    subsidiaries, affiliates, and all of our respective officers, agents,
    partners, and employees, from and against any loss, damage, liability,
    claim, or demand, including reasonable attorneys’ fees and expenses,
    made by any third party due to or arising out of:
  </p>

  <ul>
    <li>your Contributions;</li>
    <li>use of the Services;</li>
    <li>breach of these Legal Terms;</li>
    <li>
      any breach of your representations and warranties set forth in these
      Legal Terms;
    </li>
    <li>
      your violation of the rights of a third party, including but not
      limited to intellectual property rights; or
    </li>
    <li>
      any overt harmful act toward any other user of the Services with whom
      you connected via the Services.
    </li>
  </ul>

  <p className="terms-p">
    Notwithstanding the foregoing, we reserve the right, at your expense,
    to assume the exclusive defence and control of any matter for which you
    are required to indemnify us, and you agree to cooperate, at your
    expense, with our defence of such claims.
  </p>

  <p className="terms-p">
    We will use reasonable efforts to notify you of any such claim, action,
    or proceeding which is subject to this indemnification upon becoming
    aware of it.
  </p>
</section>


<section id="user-data" className="legal-section">
  <h2 className="terms-h2">27. USER DATA</h2>

  <p className="terms-p">
    WE WILL MAINTAIN CERTAIN DATA THAT YOU TRANSMIT TO THE SERVICES FOR THE
    PURPOSE OF MANAGING THE PERFORMANCE OF THE SERVICES, AS WELL AS DATA
    RELATING TO YOUR USE OF THE SERVICES.
  </p>

  <p className="terms-p">
    ALTHOUGH WE PERFORM REGULAR ROUTINE BACKUPS OF DATA, YOU ARE SOLELY
    RESPONSIBLE FOR ALL DATA THAT YOU TRANSMIT OR THAT RELATES TO ANY
    ACTIVITY YOU HAVE UNDERTAKEN USING THE SERVICES.
  </p>

  <p className="terms-p">
    YOU AGREE THAT WE SHALL HAVE NO LIABILITY TO YOU FOR ANY LOSS OR
    CORRUPTION OF ANY SUCH DATA, AND YOU HEREBY WAIVE ANY RIGHT OF ACTION
    AGAINST US ARISING FROM ANY SUCH LOSS OR CORRUPTION OF SUCH DATA.
  </p>
</section>


<section id="electronic" className="legal-section">
  <h2 className="terms-h2">28. ELECTRONIC COMMUNICATIONS, TRANSACTIONS, AND SIGNATURES</h2>

  <p className="terms-p">
    VISITING THE SERVICES, SENDING US EMAILS, AND COMPLETING ONLINE FORMS
    CONSTITUTE ELECTRONIC COMMUNICATIONS.
  </p>

  <p className="terms-p">
    YOU CONSENT TO RECEIVE ELECTRONIC COMMUNICATIONS, AND YOU AGREE THAT ALL
    AGREEMENTS, NOTICES, DISCLOSURES, AND OTHER COMMUNICATIONS WE PROVIDE TO
    YOU ELECTRONICALLY, VIA EMAIL AND ON THE SERVICES, SATISFY ANY LEGAL
    REQUIREMENT THAT SUCH COMMUNICATION BE IN WRITING.
  </p>

  <p className="terms-p">
    YOU HEREBY AGREE TO THE USE OF ELECTRONIC SIGNATURES, CONTRACTS, ORDERS,
    AND OTHER RECORDS, AND TO ELECTRONIC DELIVERY OF NOTICES, POLICIES, AND
    RECORDS OF TRANSACTIONS INITIATED OR COMPLETED BY US OR VIA THE
    SERVICES.
  </p>

  <p className="terms-p">
    YOU HEREBY WAIVE ANY RIGHTS OR REQUIREMENTS UNDER ANY STATUTES,
    REGULATIONS, RULES, ORDINANCES, OR OTHER LAWS IN ANY JURISDICTION WHICH
    REQUIRE AN ORIGINAL SIGNATURE OR DELIVERY OR RETENTION OF NON-ELECTRONIC
    RECORDS, OR TO PAYMENTS OR THE GRANTING OF CREDITS BY ANY MEANS OTHER
    THAN ELECTRONIC MEANS.
  </p>
</section>


<section id="inter" className="legal-section">
  <h2 className="terms-h2">29. INTERMEDIARY SAFE HARBOUR</h2>

  <p className="terms-p">
    SNATCHO LLP ACTS AS AN INTERMEDIARY WITHIN THE MEANING OF SECTION 2(1)(W)
    OF THE INFORMATION TECHNOLOGY ACT, 2000 AND IS ENTITLED TO THE SAFE
    HARBOUR PROTECTIONS UNDER SECTION 79 OF THE INFORMATION TECHNOLOGY ACT,
    2000 AND THE RULES MADE THEREUNDER.
  </p>

  <p className="terms-p">
    SNATCHO LLP DOES NOT INITIATE THE TRANSMISSION OF INFORMATION, SELECT THE
    RECEIVER OF THE TRANSMISSION, OR SELECT OR MODIFY THE INFORMATION
    CONTAINED IN THE TRANSMISSION.
  </p>

  <p className="terms-p">
    ANY THIRD-PARTY CONTENT, LISTINGS, LINKS, ADVERTISEMENTS, REVIEWS, OR
    INFORMATION MADE AVAILABLE THROUGH THE SERVICES ARE PROVIDED BY USERS OR
    THIRD PARTIES.
  </p>

  <p className="terms-p">
    SNATCHO LLP SHALL NOT BE LIABLE FOR ANY THIRD-PARTY INFORMATION, DATA, OR
    COMMUNICATION MADE AVAILABLE OR HOSTED THROUGH THE SERVICES, PROVIDED
    THAT IT OBSERVES DUE DILIGENCE WHILE DISCHARGING ITS DUTIES UNDER
    APPLICABLE LAW AND COMPLIES WITH LAWFUL ORDERS OR DIRECTIONS ISSUED BY
    COMPETENT GOVERNMENTAL OR JUDICIAL AUTHORITIES.
  </p>

  <p className="terms-p">
    SNATCHO OBSERVES DUE DILIGENCE OBLIGATIONS UNDER THE INFORMATION
    TECHNOLOGY (INTERMEDIARY GUIDELINES AND DIGITAL MEDIA ETHICS CODE) RULES,
    2021.
  </p>
</section>

<section id="misc" className="legal-section">
  <h2 className="terms-h2">30. MISCELLANEOUS</h2>

  <p className="terms-p">
    THESE LEGAL TERMS AND ANY POLICIES OR OPERATING RULES POSTED BY US ON THE
    SERVICES OR IN RESPECT TO THE SERVICES CONSTITUTE THE ENTIRE AGREEMENT
    AND UNDERSTANDING BETWEEN YOU AND US.
  </p>

  <p className="terms-p">
    OUR FAILURE TO EXERCISE OR ENFORCE ANY RIGHT OR PROVISION OF THESE LEGAL
    TERMS SHALL NOT OPERATE AS A WAIVER OF SUCH RIGHT OR PROVISION.
  </p>

  <p className="terms-p">
    THESE LEGAL TERMS OPERATE TO THE FULLEST EXTENT PERMISSIBLE BY LAW.
  </p>

  <p className="terms-p">
    WE MAY ASSIGN ANY OR ALL OF OUR RIGHTS AND OBLIGATIONS TO OTHERS AT ANY
    TIME.
  </p>

  <p className="terms-p">
    WE SHALL NOT BE RESPONSIBLE OR LIABLE FOR ANY LOSS, DAMAGE, DELAY, OR
    FAILURE TO ACT CAUSED BY ANY CAUSE BEYOND OUR REASONABLE CONTROL.
  </p>

  <p className="terms-p">
    IF ANY PROVISION OR PART OF A PROVISION OF THESE LEGAL TERMS IS
    DETERMINED TO BE UNLAWFUL, VOID, OR UNENFORCEABLE, THAT PROVISION OR PART
    OF THE PROVISION IS DEEMED SEVERABLE FROM THESE LEGAL TERMS AND DOES NOT
    AFFECT THE VALIDITY AND ENFORCEABILITY OF ANY REMAINING PROVISIONS.
  </p>

  <p className="terms-p">
    THERE IS NO JOINT VENTURE, PARTNERSHIP, EMPLOYMENT, OR AGENCY
    RELATIONSHIP CREATED BETWEEN YOU AND US AS A RESULT OF THESE LEGAL
    TERMS OR USE OF THE SERVICES.
  </p>

  <p className="terms-p">
    YOU AGREE THAT THESE LEGAL TERMS WILL NOT BE CONSTRUED AGAINST US BY
    VIRTUE OF HAVING DRAFTED THEM.
  </p>

  <p className="terms-p">
    YOU HEREBY WAIVE ANY AND ALL DEFENCES YOU MAY HAVE BASED ON THE
    ELECTRONIC FORM OF THESE LEGAL TERMS AND THE LACK OF SIGNING BY THE
    PARTIES HERETO TO EXECUTE THESE LEGAL TERMS.
  </p>
</section>

<section id="contact" className="legal-section">
  <h2 className="terms-h2">31. CONTACT US</h2>
  <p className="terms-p">
    Snatcho LLP<br />
    Flat No. 304, G/3 Building, Suryakiran Chs Ltd<br />
    Mira Road, Thane – 401107<br />
    Maharashtra, India<br />
    {/* <strong>snatcholabs@snatchoindia.com</strong> */}
  </p>
  
  {/* {" "} */}
  <a
    href="mailto:snatcholabs@snatchoindia.com"
    className="email-link"
  >
    snatcholabs@snatchoindia.com
  </a>
</section>



      </div>
      <ScrollToTopButton />
    </div>
  );
}

export default TermsAndConditions;

