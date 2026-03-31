import "./PrivacyPolicy.css";
import ScrollToTopButton from '../components/ScrollToTopButton';

function PrivacyPolicy() {
    const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      const offsetTop = section.offsetTop - 100; // Offset for navbar
      window.scrollTo({ top: offsetTop, behavior: "smooth" });
    }
  };
  return (
    <>
      <div className="privacy-brand-container">
      <h1 className="privacy-legal-page-title">Privacy Policy</h1>

  <div className="privacy-content-card">
  <div className="privacy-privpolicy_snatcho">

    <p className="privacy_paragraph">
      This Privacy Notice for Snatcho LLP (&apos;we&apos;, &apos;us&apos;,
      or &apos;our&apos;), describes how and why we might access, collect,
      store, use, and/or share (&apos;process&apos;) your personal
      information when you use our services (&apos;Services&apos;),
      including when you :
    </p>

    <ul className="privacy_list">
      <li>
        Visit our website at{" "}
        <a
          href="https://www.snatchoindia.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          https://www.snatchoindia.com
        </a>{" "}
        or any website of ours that links to this Privacy Notice.
      </li>

      <li>
        Download and use our mobile application (Snatcho), our Facebook
        application (Snatcho), or any other application of ours that links
        to this Privacy Notice.
      </li>

      <li>
        Use SNAIA, Snatcho. Welcome to Snatcho (&quot;we&quot;, &quot;us&quot;,
        &quot;our&quot;). Snatcho is a technology platform that provides
        AI-driven product discovery, price comparison, deal aggregation,
        and shopping assistance through web, app, and messaging bots.
      </li>

      <li>
        Engage with us in other related ways, including any marketing or
        events.
      </li>
    </ul>

    <p className="privacy_paragraph">
      Questions or concerns? Reading this Privacy Notice will help you
      understand your privacy rights and choices. We are responsible for
      making decisions about how your personal information is processed.
      If you do not agree with our policies and practices, please do not
      use our Services. If you still have any questions or concerns,
      please contact us at{" "}
      <a href="mailto:hello@snatchoindia.com">
        hello@snatchoindia.com
      </a>.
    </p>

  </div>
</div>

        {/* CARD 2 – SUMMARY */}
        <div className="privacy-content-card">
  <div className="privacy-content-wrapper">

    <h2 className="privacy-header">SUMMARY OF KEY POINTS</h2>

    <p className="privacy-paragraph">
      This summary provides key points from our Privacy Notice, but you can find
      out more details about any of these topics by clicking the link following
      each key point or by using our table of contents below to find the section
      you are looking for.
    </p>

    <p className="privacy-paragraph">
      This Privacy Policy is governed by applicable Indian laws, including the
      Information Technology Act, 2000 and the Information Technology (Reasonable
      Security Practices and Procedures and Sensitive Personal Data or
      Information) Rules, 2011, and the Digital Personal Data Protection Act, 2023
      (DPDP Act). Under the Digital Personal Data Protection Act, 2023, users have
      the right to access, correction, erasure, grievance redressal, and
      nomination.
    </p>

    <p className="privacy-paragraph">
      <strong>What personal information do we process?</strong> When you visit,
      use, or navigate our Services, we may process personal information
      depending on how you interact with us and the Services, the choices you
      make, and the products and features you use. Learn more about personal
      information you disclose to us.
    </p>

    <p className="privacy-paragraph">
      <strong>Do we process any sensitive personal information?</strong> Some of
      the information may be considered &apos;special&apos; or
      &apos;sensitive&apos; in certain jurisdictions, for example your racial or
      ethnic origins, sexual orientation, and religious beliefs. We do not
      process sensitive personal information.
    </p>

    <p className="privacy-paragraph">
      <strong>Do we collect any information from third parties?</strong> We may
      collect information from public databases, marketing partners, social
      media platforms, and other outside sources. Learn more about information
      collected from other sources.
    </p>

    <p className="privacy-paragraph">
      <strong>How do we process your information?</strong> We process your
      information to provide, improve, and administer our Services, communicate
      with you, for security and fraud prevention, and to comply with law. We may
      also process your information for other purposes with your consent. We
      process your information only when we have a valid legal reason to do so.
      Learn more about how we process your information.
    </p>

    <p className="privacy-paragraph">
      <strong>
        In what situations and with which parties do we share personal
        information?
      </strong>{" "}
      We may share information in specific situations and with specific third
      parties. Learn more about when and with whom we share your personal
      information.
    </p>

    <p className="privacy-paragraph">
      <strong>How do we keep your information safe?</strong> We have adequate
      organisational and technical processes and procedures in place to protect
      your personal information. However, no electronic transmission over the
      internet or information storage technology can be guaranteed to be 100%
      secure, so we cannot promise or guarantee that hackers, cybercriminals, or
      other unauthorised third parties will not be able to defeat our security
      and improperly collect, access, steal, or modify your information. Learn
      more about how we keep your information safe.
    </p>

    <p className="privacy-paragraph">
      <strong>What are your rights?</strong> Depending on where you are located
      geographically, the applicable privacy law may mean you have certain
      rights regarding your personal information. Learn more about your privacy
      rights.
    </p>

    <p className="privacy-paragraph">
      <strong>How do you exercise your rights?</strong> The easiest way to
      exercise your rights is by contacting us at{" "}
      <a href="mailto:snatcholabs@snatchoindia.com">
        snatcholabs@snatchoindia.com
      </a>
      . We will consider and act upon any request in accordance with applicable
      data protection laws.
    </p>

    <p className="privacy-paragraph">
      Want to learn more about what we do with any information we collect?
      Review the Privacy Notice in full.
    </p>

  </div>
</div>


        {/* CARD 3 – TABLE OF CONTENTS */}
        <section className="privacy-content-card toc">
  <h2>TABLE OF CONTENTS</h2>

  <ul>
    <li onClick={() => scrollToSection("info")}>
      1. What Information Do We Collect?
    </li>

    <li onClick={() => scrollToSection("how-do-we-process-your-information")}>
      2. How Do We Process Your Information?
    </li>

    <li onClick={() => scrollToSection("when-and-with-whom-do-we-share")}>
      3. When and With Whom Do We Share Your Personal Information?
    </li>

    <li onClick={() => scrollToSection("third-party-websites")}>
      4. What Is Our Stance on Third-Party Websites?
    </li>

    <li onClick={() => scrollToSection("cookies-and-tracking")}>
      5. Do We Use Cookies and Other Tracking Technologies?
    </li>

    <li onClick={() => scrollToSection("ai-products")}>
      6. Do We Offer Artificial Intelligence-Based Products?
    </li>

    <li onClick={() => scrollToSection("social-logins")}>
      7. How Do We Handle Your Social Logins?
    </li>

    <li onClick={() => scrollToSection("data-retention")}>
      8. How Long Do We Keep Your Information?
    </li>

    <li onClick={() => scrollToSection("data-security")}>
      9. How Do We Keep Your Information Safe?
    </li>

    <li onClick={() => scrollToSection("child-safety")}>
      10. Children’s Privacy
    </li>

    <li onClick={() => scrollToSection("privacy-rights")}>
      11. What Are Your Privacy Rights?
    </li>

    <li onClick={() => scrollToSection("controls-for-do-not-track-features")}>
      12. Controls for Do-Not-Track Features
    </li>

    <li onClick={() => scrollToSection("update")}>
      13. Do We Make Updates to This Notice?
    </li>

    <li onClick={() => scrollToSection("contact-us")}>
      14. How Can You Contact Us About This Notice?
    </li>
    <li onClick={() => scrollToSection("review")}>
      15. How Can You Review, Update, or Delete the Data We Collect From You?
    </li>
  </ul>
</section>


        {/* CARD 4+ – REMAINING SECTIONS */}
        {/* ===============================
    1. WHAT INFORMATION DO WE COLLECT?
================================ */}
<section
  id="info"
  className="privacy-content-card"
>
  <div className="privacy-privpolicy_snatcho">

    <h2 className="privacy_header">
      1. WHAT INFORMATION DO WE COLLECT?
    </h2>

    <p className="privacy_paragraph">
      <strong>Personal information you disclose to us</strong><br />
      <em>In Short:</em> We collect personal information that you provide to us.
    </p>

    <p className="privacy_paragraph">
      We collect personal information that you voluntarily provide to us when
      you register on the Services, express an interest in obtaining information
      about us or our products and Services, when you participate in activities
      on the Services, or otherwise when you contact us.
    </p>

    <p className="privacy_paragraph">
      <strong>Personal Information Provided by You.</strong> The personal
      information that we collect depends on the context of your interactions
      with us and the Services, the choices you make, and the products and
      features you use. The personal information we collect may include:
    </p>

    <ul className="privacy_list">
      <li>Names</li>
      <li>Phone numbers</li>
      <li>Email addresses</li>
      <li>Usernames</li>
      <li>Passwords</li>
      <li>Billing addresses</li>
      <li>Contact or authentication data</li>
    </ul>

    <p className="privacy_paragraph">
      <strong>Sensitive Information.</strong> We do not process sensitive
      information.
    </p>

    <p className="privacy_paragraph">
      <strong>Payment Data.</strong> All payment transactions are processed by
      third-party payment gateways compliant with RBI and PCI-DSS standards
      (e.g., Razorpay, Stripe, Paytm, or similar providers). Snatcho does not sell
      products or process product payments. Any payment data collected relates
      only to subscriptions or platform services.
    </p>

    <p className="privacy_paragraph">
      <strong>Social Media Login Data.</strong> We may provide you with the
      option to register with us using your existing social media account
      details (such as Facebook or X). If you choose to register in this way, we
      will collect certain profile information about you from the social media
      provider, as described in the section titled{' '}
      <em>“How Do We Handle Your Social Logins?”</em>
    </p>

    <p className="privacy_paragraph">
      <strong>Application Data.</strong> If you use our application(s), we may
      collect the following information if you choose to provide us with access
      or permission:
    </p>

    <ul className="privacy_list">
      <li>Geolocation information</li>
      <li>Mobile device access (camera, SMS, etc.)</li>
      <li>Mobile device data (device ID, OS, browser type, IP address)</li>
      <li>Push notification preferences</li>
    </ul>

    <p className="privacy_paragraph">
      This information is primarily needed to maintain the security and
      operation of our application(s), for troubleshooting, and for internal
      analytics and reporting purposes.
    </p>

    <p className="privacy_paragraph">
      All personal information that you provide to us must be true, complete,
      and accurate, and you must notify us of any changes to such personal
      information.
    </p>

    <p className="privacy_paragraph">
      <strong>Information automatically collected</strong><br />
      <em>In Short:</em> Some information — such as your IP address and browser
      or device characteristics — is collected automatically when you visit our
      Services.
    </p>

    <p className="privacy_paragraph">
      We automatically collect certain information when you visit, use, or
      navigate the Services. This information does not reveal your specific
      identity but may include device and usage information such as IP address,
      browser type, operating system, language preferences, referring URLs,
      country, location, and usage patterns.
    </p>

    <ul className="privacy_list">
      <li>Log and usage data</li>
      <li>Device data</li>
      <li>Location data (precise or imprecise)</li>
    </ul>

    <p className="privacy_paragraph">
      <strong>Information collected from other sources</strong><br />
      <em>In Short:</em> We may collect limited data from public databases,
      marketing partners, social media platforms, and other outside sources.
    </p>

    <p className="privacy_paragraph">
      If you interact with us on a social media platform, we may receive
      information such as your name, email address, gender, and profile data,
      subject to your privacy settings on those platforms.
    </p>

  </div>
</section>


        {/* ===============================
    2. HOW DO WE PROCESS YOUR INFORMATION?
================================ */}
<section
  id="how-do-we-process-your-information"
  className="privacy-content-card"
>
  <div className="privacy-privpolicy_snatcho">

    <h2 className="privacy_header">
      2. HOW DO WE PROCESS YOUR INFORMATION?
    </h2>

    <p className="privacy_paragraph">
      <em>In Short:</em> We process your information to provide, improve, and
      administer our Services, communicate with you, for security and fraud
      prevention, and to comply with law. We may also process your information
      for other purposes with your consent.
    </p>

    <p className="privacy_paragraph">
      We process your personal information for a variety of reasons, depending
      on how you interact with our Services, including :
    </p>

    <ul className="privacy_list">
      <li>
        <strong>To facilitate account creation and authentication.</strong>{' '}
        We may process your information so you can create and log in to your
        account, as well as keep your account in working order.
      </li>

      <li>
        <strong>To deliver and facilitate delivery of services.</strong>{' '}
        We may process your information to provide you with the requested
        service.
      </li>

      <li>
        <strong>To respond to user inquiries and offer support.</strong>{' '}
        We may process your information to respond to your inquiries and solve
        any potential issues you might have with the requested service.
      </li>

      <li>
        <strong>To send administrative information.</strong>{' '}
        We may process your information to send you details about our products
        and services, changes to our terms and policies, and other similar
        information.
      </li>

      <li>
        <strong>To fulfil and manage subscriptions or platform-related services.</strong>{' '}
        We may process your information to fulfil and manage subscriptions,
        payments, and related platform services.
      </li>

      <li>
        <strong>To enable user-to-user communications.</strong>{' '}
        We may process your information if you choose to use any of our
        offerings that allow communication with another user.
      </li>

      <li>
        <strong>To request feedback.</strong>{' '}
        We may process your information when necessary to request feedback and
        to contact you about your use of our Services.
      </li>

      <li>
        <strong>To send marketing and promotional communications.</strong>{' '}
        We may process the personal information you send to us for marketing
        purposes, in accordance with your marketing preferences. You can opt
        out at any time.
      </li>

      <li>
        <strong>To deliver targeted advertising.</strong>{' '}
        We may process your information to develop and display personalised
        content and advertisements tailored to your interests and location.
      </li>

      <li>
        <strong>To post testimonials.</strong>{' '}
        We may post testimonials on our Services that may contain personal
        information.
      </li>

      <li>
        <strong>To protect our Services.</strong>{' '}
        We may process your information to keep our Services safe and secure,
        including fraud monitoring and prevention.
      </li>

      <li>
        <strong>To administer prize draws and competitions.</strong>{' '}
        We may process your information to administer contests, promotions, and
        prize draws.
      </li>

      <li>
        <strong>To evaluate and improve our Services.</strong>{' '}
        We may process your information to analyse usage trends, determine the
        effectiveness of promotional campaigns, and improve our Services,
        products, marketing, and your experience.
      </li>

      <li>
        <strong>To identify usage trends.</strong>{' '}
        We may process information about how you use our Services to better
        understand usage patterns.
      </li>

      <li>
        <strong>To determine marketing effectiveness.</strong>{' '}
        We may process your information to understand which campaigns are most
        relevant to users.
      </li>

      <li>
        <strong>To comply with legal obligations.</strong>{' '}
        We may process your information to comply with applicable laws, respond
        to legal requests, and exercise or defend legal rights.
      </li>
    </ul>

  </div>
</section>
    
    {/* ===============================
    3. WHEN AND WITH WHOM DO WE SHARE YOUR PERSONAL INFORMATION?
================================ */}
<section
  id="when-and-with-whom-do-we-share"
  className="privacy-content-card"
>
  <div className="privacy-privpolicy_snatcho">

    <h2 className="privacy_header">
      3. WHEN AND WITH WHOM DO WE SHARE YOUR PERSONAL INFORMATION?
    </h2>

    <p className="privacy_paragraph">
      <em>In Short:</em> We may share information in specific situations described
      in this section and/or with the following third parties.
    </p>

    <p className="privacy_paragraph">
      We may need to share your personal information in the following situations:
    </p>

    <ul className="privacy_list">
      <li>
        <strong>Business Transfers.</strong>{' '}
        We may share or transfer your information in connection with, or during
        negotiations of, any merger, sale of company assets, financing, or
        acquisition of all or a portion of our business to another company.
      </li>

      <li>
        <strong>When we use Google Maps Platform APIs.</strong>{' '}
        We may share your information with certain Google Maps Platform APIs
        (such as Google Maps API and Places API) to provide location-based
        services. This may include your device’s location, such as latitude and
        longitude coordinates, and other related information.
        <br /><br />
        Google Maps uses GPS, Wi-Fi, and cell towers to estimate your location.
        GPS is accurate to approximately 20 meters, while Wi-Fi and cell towers
        help improve accuracy when GPS signals are weak, such as indoors. We may
        store this location data on your device for up to six (6) months. You
        may revoke your consent at any time by contacting us using the details
        provided in this Privacy Notice.
      </li>

      <li>
        <strong>Affiliates.</strong>{' '}
        We may share your information with our affiliates, including our parent
        company, subsidiaries, joint venture partners, or other companies under
        common control. All affiliates are required to honour this Privacy
        Notice.
      </li>

      <li>
        <strong>Business Partners.</strong>{' '}
        We may share your information with our business partners to offer you
        certain products, services, or promotions.
      </li>

      <li>
        <strong>Offer Wall.</strong>{' '}
        Our application(s) may display a third-party hosted offer wall. This
        allows third-party advertisers to offer rewards such as virtual
        currency, gifts, or other items in exchange for completing an
        advertisement offer.
        <br /><br />
        When you click on an offer wall, you will be redirected to an external
        website and will leave our application(s). A unique identifier, such as
        your user ID, may be shared with the offer wall provider to prevent
        fraud and properly credit your account.
      </li>
    </ul>

  </div>
</section>

    {/* ===============================
    4. WHAT IS OUR STANCE ON THIRD-PARTY WEBSITES?
================================ */}
<section
  id="third-party-websites"
  className="privacy-content-card"
>
  <div className="privacy-privpolicy_snatcho">

    <h2 className="privacy_header">
      4. WHAT IS OUR STANCE ON THIRD-PARTY WEBSITES?
    </h2>

    <p className="privacy_paragraph">
      <em>In Short:</em> We are not responsible for the safety of any information
      that you share with third parties that we may link to or who advertise on
      our Services, but are not affiliated with our Services.
    </p>

    <p className="privacy_paragraph">
      The Services, including our offer wall, may link to third-party websites,
      online services, or mobile applications and/or contain advertisements from
      third parties that are not affiliated with us and which may link to other
      websites, services, or applications.
    </p>

    <p className="privacy_paragraph">
      Accordingly, we do not make any guarantee regarding any such third parties,
      and we will not be liable for any loss or damage caused by the use of such
      third-party websites, services, or applications. The inclusion of a link
      towards a third-party website, service, or application does not imply an
      endorsement by us.
    </p>

    <p className="privacy_paragraph">
      We cannot guarantee the safety and privacy of data you provide to any
      third-party websites. Any data collected by third parties is not covered
      by this Privacy Notice. We are not responsible for the content, privacy,
      or security practices of any third-party websites, services, or
      applications that may be linked to or from our Services.
    </p>

    <p className="privacy_paragraph">
      You should review the privacy policies of such third parties and contact
      them directly to respond to your questions.
    </p>

  </div>
</section>

    {/* ===============================
    5. DO WE USE COOKIES AND OTHER TRACKING TECHNOLOGIES?
================================ */}
<section
  id="cookies-and-tracking"
  className="privacy-content-card"
>
  <div className="privacy-privpolicy_snatcho">

    <h2 className="privacy_header">
      5. DO WE USE COOKIES AND OTHER TRACKING TECHNOLOGIES?
    </h2>

    <p className="privacy_paragraph">
      <em>In Short:</em> We may use cookies and other tracking technologies to
      collect and store your information.
    </p>

    <p className="privacy_paragraph">
      We may use cookies and similar tracking technologies (such as web beacons
      and pixels) to gather information when you interact with our Services.
      These technologies help us maintain the security of our Services and your
      account, prevent crashes, fix bugs, save your preferences, and assist with
      basic site functionality.
    </p>

    <p className="privacy_paragraph">
      We also permit third parties and service providers to use online tracking
      technologies on our Services for analytics and advertising purposes,
      including to help manage and display advertisements, tailor advertising
      to your interests, or send abandoned shopping cart reminders (depending on
      your communication preferences).
    </p>

    <p className="privacy_paragraph">
      Specific information about how we use such technologies and how you can
      refuse certain cookies is set out in our Cookie Notice.
    </p>

    <p className="privacy_paragraph">
      <strong>Google Analytics.</strong> We may share your information with
      Google Analytics to track and analyse the use of the Services. The Google
      Analytics Advertising Features we may use include:
    </p>

    <ul className="privacy_list">
      <li>Google Analytics Demographics and Interests Reporting</li>
      <li>Remarketing with Google Analytics</li>
      <li>Google Display Network Impressions Reporting</li>
    </ul>

    <p className="privacy_paragraph">
      To opt out of being tracked by Google Analytics across the Services, you
      can use the Google Analytics Opt-out Browser Add-on. You may also opt out
      of Google Analytics Advertising Features through Ads Settings or Ad
      Settings for mobile apps.
    </p>

    <p className="privacy_paragraph">
      Additional opt-out options are available through industry organisations.
      For more information on Google’s privacy practices, please review Google’s
      Privacy & Terms documentation.
    </p>

  </div>
</section>

    {/* ===============================
    6. DO WE OFFER ARTIFICIAL INTELLIGENCE-BASED PRODUCTS?
================================ */}
<section
  id="ai-products"
  className="privacy-content-card"
>
  <div className="privacy-privpolicy_snatcho">

    <h2 className="privacy_header">
      6. DO WE OFFER ARTIFICIAL INTELLIGENCE-BASED PRODUCTS?
    </h2>

    <p className="privacy_paragraph">
      <strong>AI-generated outputs are advisory in nature</strong> and should not
      be treated as financial, legal, or professional advice. Users are
      responsible for final purchase decisions.
    </p>

    <p className="privacy_paragraph">
      <em>In Short:</em> We offer products, features, or tools powered by
      artificial intelligence, machine learning, or similar technologies.
    </p>

    <p className="privacy_paragraph">
      As part of our Services, we offer products, features, or tools powered by
      artificial intelligence, machine learning, or similar technologies
      (collectively, <em>“AI Products”</em>). These tools are designed to enhance
      your experience and provide innovative solutions.
    </p>

    <p className="privacy_paragraph">
      The terms in this Privacy Notice govern your use of the AI Products within
      our Services. AI-generated outputs are informational and probabilistic in
      nature, and Snatcho does not guarantee accuracy, pricing, availability, or
      outcomes based on AI suggestions.
    </p>

    <p className="privacy_paragraph">
      <strong>Use of AI Technologies</strong>
    </p>

    <p className="privacy_paragraph">
      We provide the AI Products through third-party service providers
      (<em>“AI Service Providers”</em>), including Groq and Novita. As outlined in
      this Privacy Notice, your input, output, and personal information may be
      shared with and processed by these AI Service Providers to enable the use
      of our AI Products for the purposes described in the section titled{' '}
      <em>“When and With Whom Do We Share Your Personal Information?”</em>
    </p>

    <p className="privacy_paragraph">
      You must not use the AI Products in any way that violates the terms or
      policies of any AI Service Provider.
    </p>

    <p className="privacy_paragraph">
      <strong>Our AI Products</strong>
    </p>

    <p className="privacy_paragraph">
      Our AI Products are designed for the following functions:
    </p>

    <ul className="privacy_list">
      <li>AI bots</li>
    </ul>

    <p className="privacy_paragraph">
      <strong>How We Process Your Data Using AI</strong>
    </p>

    <p className="privacy_paragraph">
      All personal information processed using our AI Products is handled in
      accordance with this Privacy Notice and our agreements with third parties.
      This ensures strong security measures and safeguards your personal
      information throughout the process.
    </p>

  </div>
</section>

    {/* ===============================
    7. HOW DO WE HANDLE YOUR SOCIAL LOGINS?
================================ */}
<section
  id="social-logins"
  className="privacy-content-card"
>
  <div className="privacy-privpolicy_snatcho">

    <h2 className="privacy_header">
      7. HOW DO WE HANDLE YOUR SOCIAL LOGINS?
    </h2>

    <p className="privacy_paragraph">
      <em>In Short:</em> If you choose to register or log in to our Services using
      a social media account, we may have access to certain information about you.
    </p>

    <p className="privacy_paragraph">
      We only access the minimum data required for authentication and do not post
      on your behalf.
    </p>

    <p className="privacy_paragraph">
      Our Services offer you the ability to register and log in using your
      third-party social media account details (such as Facebook or X logins).
      When you choose to do this, we will receive certain profile information
      about you from your social media provider.
    </p>

    <p className="privacy_paragraph">
      The profile information we receive may vary depending on the social media
      provider concerned, but will often include your name, email address,
      friends list, and profile picture, as well as other information you choose
      to make public on such a social media platform.
    </p>

    <p className="privacy_paragraph">
      If you log in using Facebook, we may also request access to additional
      permissions related to your account, such as your friends, check-ins, and
      likes. You may choose to grant or deny us access to each individual
      permission.
    </p>

    <p className="privacy_paragraph">
      We will use the information we receive only for the purposes described in
      this Privacy Notice or as otherwise made clear to you on the relevant
      Services. Please note that we do not control, and are not responsible for,
      how your third-party social media provider uses your personal information.
    </p>

    <p className="privacy_paragraph">
      We recommend that you review the privacy notice of your social media
      provider to understand how they collect, use, and share your personal
      information, and how you can set your privacy preferences on their sites
      and applications.
    </p>

  </div>
</section>
    
    {/* ===============================
    7. HOW LONG DO WE KEEP YOUR INFORMATION?
================================ */}
<section id="data-retention" className="privacy-content-card">
  <div className="privacy-privpolicy_snatcho">
    <h2 className="privacy_header">
      7. HOW LONG DO WE KEEP YOUR INFORMATION?
    </h2>

    <p className="privacy_paragraph">
      <em>In Short:</em> We keep your information for as long as necessary to
      fulfil the purposes outlined in this Privacy Notice unless otherwise
      required by law.
    </p>

    <p className="privacy_paragraph">
      We will only keep your personal information for as long as it is necessary
      for the purposes set out in this Privacy Notice, unless a longer retention
      period is required or permitted by law (such as tax, accounting, or other
      legal requirements).
    </p>

    <p className="privacy_paragraph">
      No purpose in this notice will require us to keep your personal
      information for longer than the period during which users maintain an
      account with us.
    </p>

    <p className="privacy_paragraph">
      When we have no ongoing legitimate business need to process your personal
      information, we will either delete or anonymise such information. If this
      is not possible (for example, where data is stored in backup archives), we
      will securely store the data and isolate it from any further processing
      until deletion is possible.
    </p>

  </div>
</section>
    
    {/* ===============================
    8. HOW DO WE KEEP YOUR INFORMATION SAFE?
================================ */}
<section id="data-security" className="privacy-content-card">
  <div className="privacy-privpolicy_snatcho">
    <h2 className="privacy_header">
      8. HOW DO WE KEEP YOUR INFORMATION SAFE?
    </h2>

    <p className="privacy_paragraph">
      <em>In Short:</em> We aim to protect your personal information through a
      system of organisational and technical security measures.
    </p>

    <p className="privacy_paragraph">
      We have implemented appropriate and reasonable technical and
      organisational security measures designed to protect the security of any
      personal information we process.
    </p>

    <p className="privacy_paragraph">
      However, despite our safeguards and efforts to secure your information, no
      electronic transmission over the Internet or information storage
      technology can be guaranteed to be 100% secure. As a result, we cannot
      promise or guarantee that unauthorised third parties will not be able to
      defeat our security measures and improperly access, steal, or modify your
      information.
    </p>

    <p className="privacy_paragraph">
      Transmission of personal information to and from our Services is at your
      own risk. You should only access the Services within a secure environment.
    </p>

  </div>
</section>

    {/* ===============================
    10. CHILDREN’S PRIVACY
================================ */}
<section
  id="child-safety"
  className="privacy-content-card"
>
  <div className="privacy-privpolicy_snatcho">

    <h2 className="privacy_header">
      10. CHILDREN’S PRIVACY
    </h2>

    <p className="privacy_paragraph">
      Our Services are not intended for users under the age of 18.
    </p>

    <p className="privacy_paragraph">
      We do not knowingly collect personal data from minors. If we become aware
      that personal information from a minor has been collected, we will take
      appropriate steps to delete such data as soon as possible.
    </p>

  </div>
</section>

    {/* ===============================
    11. WHAT ARE YOUR PRIVACY RIGHTS?
================================ */}
<section
  id="privacy-rights"
  className="privacy-content-card"
>
  <div className="privacy-privpolicy_snatcho">

    <h2 className="privacy_header">
      11. WHAT ARE YOUR PRIVACY RIGHTS?
    </h2>

    <p className="privacy_paragraph">
      <em>In Short:</em> You may review, change, or terminate your account at any
      time, depending on your country, province, or state of residence.
    </p>

    <p className="privacy_paragraph">
      <strong>Withdrawing your consent.</strong> If we rely on your consent to
      process your personal information, you have the right to withdraw that
      consent at any time by contacting us using the details provided in the
      section titled <em>“How Can You Contact Us About This Notice?”</em>
    </p>

    <p className="privacy_paragraph">
      Please note that withdrawing consent will not affect the lawfulness of
      processing carried out before the withdrawal, nor processing conducted on
      lawful grounds other than consent.
    </p>

    <p className="privacy_paragraph">
      <strong>Opting out of marketing communications.</strong> You can unsubscribe
      from marketing emails at any time using the unsubscribe link in emails,
      replying <em>“STOP”</em> or <em>“UNSUBSCRIBE”</em> to SMS messages, or by
      contacting us directly.
    </p>

    <p className="privacy_paragraph">
      Even if you opt out of marketing communications, we may still send you
      service-related messages necessary for account administration or customer
      support.
    </p>

    <p className="privacy_paragraph">
      <strong>Account information.</strong> You may review, update, or terminate
      your account at any time by logging into your account settings.
    </p>

    <p className="privacy_paragraph">
      Upon request to terminate your account, we will deactivate or delete your
      account and personal information from our active databases. We may retain
      certain information to prevent fraud, troubleshoot issues, enforce legal
      terms, or comply with legal obligations.
    </p>

    <p className="privacy_paragraph">
      <strong>Cookies and similar technologies.</strong> Most web browsers accept
      cookies by default. You may choose to remove or reject cookies, but doing
      so may affect certain features of our Services. You may also opt out of
      interest-based advertising where applicable.
    </p>

    <p className="privacy_paragraph">
      If you have questions or comments about your privacy rights, you may email
      us at <strong>snatcholabs@snatchoindia.com</strong>.
    </p>

  </div>
</section>

    {/* ===============================
    12. CONTROLS FOR DO-NOT-TRACK FEATURES
================================ */}
<section
  id="controls-for-do-not-track-features"
  className="privacy-content-card"
>
  <div className="privacy-privpolicy_snatcho">

    <h2 className="privacy_header">
      12. CONTROLS FOR DO-NOT-TRACK FEATURES
    </h2>

    <p className="privacy_paragraph">
      Most web browsers and some mobile operating systems and applications include
      a Do-Not-Track (“DNT”) feature that allows users to signal a preference not
      to have their online activities tracked.
    </p>

    <p className="privacy_paragraph">
      At present, no uniform technology standard for recognising and implementing
      DNT signals has been finalised. As such, we do not currently respond to DNT
      browser signals or similar automated mechanisms.
    </p>

    <p className="privacy_paragraph">
      If a standard for online tracking is adopted in the future that we are
      required to follow, we will inform you about that practice in a revised
      version of this Privacy Notice.
    </p>

  </div>
</section>
    
    {/* ===============================
    13. DO WE MAKE UPDATES TO THIS NOTICE?
================================ */}
<section
  id="update"
  className="privacy-content-card"
>
  <div className="privacy-privpolicy_snatcho">

    <h2 className="privacy_header">
      13. DO WE MAKE UPDATES TO THIS NOTICE?
    </h2>

    <p className="privacy_paragraph">
      <em>In Short:</em> Yes, we will update this notice as necessary to stay
      compliant with relevant laws.
    </p>

    <p className="privacy_paragraph">
      We may update this Privacy Notice from time to time. The updated version
      will be indicated by an updated “Revised” date at the top of this notice.
    </p>

    <p className="privacy_paragraph">
      If we make material changes to this Privacy Notice, we may notify you by
      prominently posting a notice of such changes or by directly sending you a
      notification. We encourage you to review this Privacy Notice regularly.
    </p>

  </div>
</section>

    {/* ===============================
    14. HOW CAN YOU CONTACT US ABOUT THIS NOTICE?
================================ */}
<section
  id="contact-us"
  className="privacy-content-card"
>
  <div className="privacy-privpolicy_snatcho">

    <h2 className="privacy_header">
      14. HOW CAN YOU CONTACT US ABOUT THIS NOTICE?
    </h2>

    <p className="privacy_paragraph">
      If you have questions or comments about this Privacy Notice, you may contact
      our Data Protection Officer (DPO) using the details below:
    </p>

    <p className="privacy_paragraph">
      <strong>Snatcho LLP</strong><br />
      Data Protection Officer<br />
      Flat No. 304, G/3 Building, Suryakiran CHS Ltd,<br />
      Mira Road, Thane – 401107<br />
      Thane, Maharashtra 401107<br />
      India
    </p>

    <p className="privacy_paragraph">
      Email: <strong>snatcholabs@snatchoindia.com</strong>
    </p>

  </div>
</section>

    {/* ===============================
    15. HOW CAN YOU REVIEW, UPDATE, OR DELETE THE DATA WE COLLECT FROM YOU?
================================ */}
<section
  id="review"
  className="privacy-content-card"
>
  <div className="privacy-privpolicy_snatcho">

    <h2 className="privacy_header">
      15. HOW CAN YOU REVIEW, UPDATE, OR DELETE THE DATA WE COLLECT FROM YOU?
    </h2>

    <p className="privacy_paragraph">
      Based on applicable laws, you may have the right to request access to the
      personal information we collect from you, obtain details about how it has
      been processed, correct inaccuracies, or request deletion of your personal
      information.
    </p>

    <p className="privacy_paragraph">
      You may also have the right to withdraw consent to our processing of your
      personal information. These rights may be limited in certain circumstances
      under applicable law.
    </p>

    <p className="privacy_paragraph">
      To request a review, update, or deletion of your personal information,
      please contact us at <strong>snatcholabs@snatchoindia.com</strong>.
    </p>

  </div>
</section>

   

      </div>
      <ScrollToTopButton />
      </>
  );
}

export default PrivacyPolicy;
