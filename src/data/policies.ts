/**
 * Policy content — preserved from the existing website's
 * Privacy Policy, Terms of Use and Refund Policy (shanthiakula.graphy.com).
 * Structured for readability without altering the substance of the legal text.
 */

export interface PolicySection {
  number: string
  title: string
  paragraphs: string[]
  list?: { ordered?: boolean; items: string[] }
}

export const privacyPolicySections: PolicySection[] = [
  {
    number: '01',
    title: 'Personal Information',
    paragraphs: [
      'This Privacy Policy (the “Policy”) governs the manner in which the Platform collects, uses, maintains and discloses information of its users. The Policy also describes the practices that We apply to such user information, user’s privacy rights and choices regarding their information. To clarify, this Policy applies to all users of the Platform (referred to as “Learners”, “You”, “Your”).',
      'By accessing and using the Platform, providing Your Personal Information, or by otherwise signalling Your agreement when the option is presented to You, You consent to the collection, use, and disclosure of information described in this Policy and Terms of Use and we disclaim all the liabilities arising therefrom. If You do not agree with any provisions of this Policy and/or the Terms of Use, You should not access or use the Platform or engage in communications with us and are required to leave the Platform immediately.',
      'Capitalized terms used but not defined in this Privacy Policy can be found in our Terms of Use. Please read this Policy carefully prior to accessing our Platform and using any of the services or products offered therein. If you have any questions, please contact us at the contact information provided below.',
    ],
    list: {
      items: [
        '“Personal Information” shall mean the information which identifies a Learner i.e., first and last name, identification number, email address, age, gender, location, photograph and/or phone number provided at the time of registration or any time thereafter on the Platform.',
        '“Sensitive Personal Information” shall include (i) passwords and financial data (except the truncated last four digits of credit/debit card), (ii) health data, (iii) official identifier (such as biometric data, aadhar number, social security number, driver’s license, passport, etc.), (iv) information about sexual life, sexual identifier, race, ethnicity, political or religious belief or affiliation, (v) account details and passwords, or (vi) other data/information categorized as ‘sensitive personal data’ or ‘special categories of data’ under the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011, General Data Protection Regulation (GDPR) and / or the California Consumer Privacy Act (CCPA) (“Data Protection Laws”) and in context of this Policy or other equivalent / similar legislations.',
        'Usage of the term ‘Personal Information’ shall include ‘Sensitive Personal Information’ as may be applicable to the context of its usage.',
      ],
    },
  },
  {
    number: '02',
    title: 'Information We Collect',
    paragraphs: [
      'We may collect both personal and non-personal identifiable information from You in a variety of ways, including, but not limited to, when You visit our Platform, register on the Platform, and in connection with other activities, services, features or resources we make available on the Platform. However, please note that—',
    ],
    list: {
      items: [
        'We do not ask You for Personal Information unless we truly need it; like when You are registering for any Content on the Platform.',
        'We do not share Your Personal Information with anyone except to comply with the applicable laws, develop our products and services, or protect our rights.',
        'We do not store Personal Information on our servers unless required for the on-going operation of our Platform.',
      ],
    },
  },
  {
    number: '02',
    title: 'Information We Collect — Details',
    paragraphs: [
      'Personal Identifiable Information: We may collect personal-identifiable information such as Your name and emails address to enable Your access to the Platform and services/products offered therein. We will collect personal-identifiable information from You only if such information is voluntarily submitted by You to us. You can always refuse to provide such personal identification information; however, it may prevent You from accessing services or products provided on the Platform or from engaging in certain activities on the Platform.',
      'Non-Personal Identifiable Information: When You interact with our Platform, we may collect non-personal-identifiable information such as the browser name, language preference, referring site, and the date and time of each user request, operating system and the Internet service providers utilized and other similar information.',
      'Cookies: To enhance User experience, our Platform may use “cookies”. A cookie is a string of information that a website stores on a visitor’s computer, and that the visitor’s browser provides to the website each time the visitor returns for record-keeping purposes. You may choose to set Your web browser to refuse cookies, or to notify You when cookies are being sent; however, please note that if you do so, some parts of the Platform may not function properly.',
    ],
  },
  {
    number: '03',
    title: 'How We Use and Share the Information Collected',
    paragraphs: [
      'We may collect and use Your Personal Information for the following purposes:',
      'To provide access to our Platform and/or the services/products offered therein: We use Your information as collected by us to allow You to access the Platform and the services/products offered therein, including without limitation to provide customer service, fulfil purchases through the Platform, verify User information and to resolve any glitches with our Platform. The legal basis for this processing is consent or, where applicable, our legitimate interests in the proper administration of our Platform, and/or the performance of a contract between You and us.',
      'To improve our Platform and maintain safety: We use Your information to improve and customize the Platform and services/products offered by us. Further, we also use Your information to prevent, detect, investigate, and take measures against criminal activity, fraud, misuse of or damage to our Platform or network, and other threats and violations to a third party’s or our rights and property, or the safety of our Users, or others. The legal basis for this processing is consent or, where applicable, our legitimate interests in the proper administration of our Platform, and/or the performance of a contract between You and us.',
      'To communicate with You or market our services/products: We may use the email address submitted by You to communicate with You about Your orders on the Platform, our offers, new products, services or even receive Your feedback on the Platform or any services/products offered therein. It may also be used to respond to Your inquiries, questions, and/or other requests. If at any time You would like to unsubscribe from receiving future emails, please write to us at the contact information provided below. The legal basis for this processing is consent or, where applicable, our legitimate interests in the proper administration of our Platform, and/or the performance of a contract between You and us.',
      'We do not use Personal Information for making any automated decisions affecting or creating profiles other than what is described in this Policy. We do not sell, trade, or otherwise exploit Your personal-identifiable information to others. Limited to the purposes stated hereinabove, we may share generic aggregated demographic information not linked to any personal-identifiable information regarding visitors and Users with our business partners and trusted affiliates.',
    ],
  },
  {
    number: '04',
    title: 'Your Choices',
    paragraphs: [
      'In general, all Learners have the rights specified herein this section. However, depending on where you are situated, you may have certain specific rights in respect of your Personal Information accorded by the laws of the country you are situated in.',
      'Limit the information You provide: You always have an option to choose the information You provide to us, including the option to update or delete Your information. However, please note that lack of certain information may not allow You access to the Platform or any of its features, in part or in full. For example: information required for Your registration on the Platform.',
      'Limit the communications You receive from us: Further, You will also have the option to choose what kind of communication You would like to receive from us. However, there may be certain communications that are required for legal or security purposes, including changes to various legal agreements, that you may not be able to limit.',
      'Reject Cookies and other similar technologies: You may reject or remove cookies from Your web browser; You will always have the option to change the default settings on Your web browser if the same is set to ‘accept cookies’. However, please note that some of the services/products offered on the Platform may not function or be available to You, when the cookies are rejected, removed or disabled.',
    ],
  },
  {
    number: '07',
    title: 'Your Rights',
    paragraphs: [
      'If you are a Learner, you may exercise any of these rights by using the options provided to you within the Platform upon your login. If however, you are facing any issues or require any clarifications, you can always write to us at the address noted in the ‘Grievances’ section below, and we will address your concerns to the extent required by the applicable law. Remember, you are entitled to exercise your rights as stated above only with respect to your information, including Personal Information, and not that of other Learners. Further, when we receive any requests or queries over email to the address specified in the ‘Grievances’ section below, then, as per the applicable Data Protection Laws, we may need to ask you a few additional information to verify your identity in association with the Platform and the request received.',
    ],
    list: {
      items: [
        'Right to Confirmation and Access: You have the right to get confirmation and access to your Personal Information that is with us along with other supporting information.',
        'Right to Correction: You have the right to ask us to rectify your Personal Information that is with us that you think is inaccurate. You also have the right to ask us to update your Personal Information that you think is incomplete or out-of-date.',
        'Right to be Forgotten: You have the right to restrict or prevent the continuing disclosure of your Personal Information under certain circumstances.',
        'Right to Erasure: If you wish to withdraw/remove your Personal Information from our Platform, you have the right to request erasure of your Personal Information from our Platform. However, please note that such erasure will remove all your Personal Information from our Platform (except as specifically stated in this Policy) and may result in deletion of your account on the Platform permanently, and the same will not be retrievable.',
      ],
    },
  },
  {
    number: '09',
    title: 'Protection of Your Information',
    paragraphs: [
      'We take all measures reasonably necessary to protect against the unauthorized access, use, alteration or destruction of Personal Information or such other data. Our disclosure of any such information is limited to—',
    ],
    list: {
      ordered: true,
      items: [
        'our employees, contractors and affiliated organizations (if any) that (i) need to know that information in order to process it on our behalf or to provide services available on our Platform, and (ii) that have agreed not to disclose it to others.',
        'a response to a court order, or other governmental request. Without limiting the foregoing, we reserve the right to disclose such information where we believe in good faith that such disclosure is necessary—',
      ],
    },
  },
]

export const privacyPolicyExtra: PolicySection[] = [
  {
    number: '09',
    title: 'Protection of Your Information — Continued',
    paragraphs: [
      'Without limiting the foregoing, we reserve the right to disclose such information where we believe in good faith that such disclosure is necessary to: (1) comply with applicable laws, regulations, court orders, government and law enforcement agencies’ requests; (2) protect and defend a third party’s or our rights and property, or the safety of our users, our employees, or others; or (3) prevent, detect, investigate and take measures against criminal activity, fraud and misuse or unauthorized use of our Platform and/or to enforce our Terms of Use or other agreements or policies. To the extent permitted by law, we will attempt to give You prior notice before disclosing Your information in response to such a request.',
    ],
  },
  {
    number: '10',
    title: 'Third Party Websites',
    paragraphs: [
      'You may find links to the websites and services of our partners, suppliers, advertisers, sponsors, licensors and other third parties. The content or links that appear on these sites are not controlled by us in any manner and we are not responsible for the practices employed by such websites. Further, these websites/links thereto, including their content, may be constantly changing and may have their own terms of use and privacy policies. Browsing and interaction on any other website, including websites which have a link to our Site, is subject to that terms and policies published on such websites.',
    ],
  },
  {
    number: '13',
    title: 'Cross-Border Data Transfer',
    paragraphs: [
      'Your information including any Personal Information is stored, processed, and transferred in and to the Amazon Web Service (AWS) servers and databases located in India. We may also store, process, and transfer information in and to servers in other countries depending on the location of our affiliates and service providers.',
      'Please note that these countries may have differing (and potentially less stringent) privacy laws and that Personal Information can become subject to the laws and disclosure requirements of such countries, including disclosure to governmental bodies, regulatory agencies, and private persons, as a result of applicable governmental or regulatory inquiry, court order or other similar process.',
      'If you use our Platform from outside India, including in the USA, EU, EEA, and UK, your information may be transferred to, stored, and processed in India. By accessing our Platform or otherwise giving us information, you consent to the transfer of information to India and other countries outside your country of residence.',
    ],
  },
  {
    number: '16',
    title: 'Duration for Which Your Information Is Stored',
    paragraphs: [
      'We will retain Your information for as long as it is required for us to retain for the purposes stated hereinabove, including for the purpose of complying with legal obligation or business compliances.',
      'Further, please note that we may not be able to delete all communications or photos, files, or other documents publicly made available by you on the Platform (for example: comments, feedback, etc.), however, we shall anonymize your Personal Information in such a way that you can no longer be identified as an individual in association with such information made available by you on the Platform. We will never disclose aggregated or de-identified information in a manner that could identify you as an individual.',
      'Note: If you wish to exercise any of your rights (as specified in ‘Your Rights’ section below) to access, modify and delete any or all information stored about you, then you may do so by using the options provided within the Platform. You can always write to us at the email address specified in the ‘Grievances’ section below.',
    ],
  },
  {
    number: '19',
    title: 'Modification to Privacy Policy',
    paragraphs: [
      'We may modify, revise or change our Policy from time to time; when we do, we will revise the ‘updated date’ at the beginning of this page. We encourage You to check our Platform frequently to see the recent changes. Unless stated otherwise, our current Policy applies to all information that we have about You.',
    ],
  },
  {
    number: '21',
    title: 'Grievances',
    paragraphs: [
      'If you have any questions about this Policy, wish to exercise your rights, concerns about privacy or grievances, please write to us with a thorough description via email to adpsanthi.akula@gmail.com.',
    ],
  },
]

export const termsSections: PolicySection[] = [
  {
    number: '01',
    title: 'Access and Registration',
    paragraphs: [
      'These Terms of Use set out the terms and conditions for use of this Shanthi Akula (“Website”) and any content, Public Forums, or services offered on or through the Website and/or through any mobile application(s) (“Application”) (collectively referred to as the “Platform”).',
      'These Terms of Use apply to end users of the Website (referred to as “Learners”, “You”, “Your”). These Terms of Use, including the Privacy Policy and any other terms and conditions published on the Platform or communicated to you from time to time (collectively referred to as the “Agreement”), define the relationship and responsibilities between You and Creator (as defined herein) in using the Platform. Your access to the Platform is subject to Your acceptance of this Agreement. Hence, please take Your time to read this Agreement.',
      'When we speak of “Creator”, ‘we’, ‘us’, and ‘our’, we collectively mean Shanthi Akula being the creator of this Platform and the content/materials/services contained therein.',
      'By accessing this Platform, You are agreeing to be bound by the terms of this Agreement, all applicable laws and regulations. From time-to-time, versions of the above-mentioned policies and terms are made available on the Platform for Your reference and to understand how we handle your personal information. By using or visiting the Platform and services provided to You on, from, or through the Platform, You are expressly agreeing to the terms of the Agreement and any other terms that are updated from time to time.',
      'If You disagree with any part of this Agreement or do not wish to be bound by the same, then please do not use the Platform in any manner.',
      'If you’re an individual You must be at least 18 (eighteen) years of age, or, if you are between the ages of 13 and 18, You must have Your parent or legal guardian’s permission to use the Platform. By using the Platform, You are, through Your actions, representing and warranting to us that You have obtained the appropriate consents/permissions to use the Platform. If you are under the age of 13 years or 16 years (depending on your country of residence), You may neither use our Platform in any manner nor may You register for any content or services offered therein.',
      'To access any Content (as defined below) offered on the Platform, we require You to register for the same by providing Your name and email address. Please read our Privacy Policy to understand how we handle Your information. Further, You may also be required to make payment of a fee to access the Content, if applicable. For more information, please read our ‘Payments & Refunds’ section below. You represent that the information indicated by You during Your enrolment or registration for any Content, is true and complete, that You meet the eligibility requirements for use of the Platform and the Content offered therein, and You agree to update us upon any changes to the information by writing to us at the contact information provided in the ‘Contact Us’ section below.',
      'For the purpose of this Agreement, “Content” shall mean and include any course or session (whether pre-recorded or live) published by the Creator on the Platform, including, but not limited to any reference materials and text files (if any) offered to You as part of the Content.',
      'When You register or enrol for any Content, You may also have access to discussion forums that enables You to exchange Your thoughts, knowledge in relation to the Content or its subject-matter, with us and other registrants to the Content (“Public Forum”). Participating in the Public Forum is completely Your choice and by registering or enrolling to a Content on the Platform, You are not obligated to participate in such Public Forum.',
      'We maintain and reserve the right to refuse access to the Platform or remove content posted by You in the Public Forums, at any time without notice to You, if, in our opinion, You have violated any provision of this Agreement.',
      'Further, to access the Platform and/or view the content on the Platform, You will need to use a “Supported/Compatible Device” which means a personal computer, mobile phone, portable media player, or other electronic device that meets the system and compatibility requirements and on which You are authorized to operate the Platform. The Supported/Compatible Devices to access the Platform may change from time to time and, in some cases, whether a device is (or remains) a Supported/Compatible Device may depend on software or systems provided or maintained by the device manufacturer or other third parties. Accordingly, devices that are Supported/Compatible Devices at one time may cease to be Supported/Compatible Devices in the future. Thus, kindly make sure that the device that You use is compatible with any of the systems/software used on the Platform to access the content/material offered therein.',
    ],
  },
  {
    number: '03',
    title: 'License to Use',
    paragraphs: [
      'You are granted a limited, non-exclusive license to access and view the Content on the Platform for Your own personal, non-commercial use only. Further, if so allowed on the Platform, You may temporarily download one copy of any downloadable Content [including Creator Content (defined below)] on the Platform for personal and non-commercial transitory viewing only.',
      'This license does not grant You the right to assign or sublicense the license granted under this Agreement to anyone else. Further, You may not—',
      'For the purpose of this Agreement, “Creator Content” shall mean and include any audio files, video files, audio-visual files, images, text materials (including .doc, .docx, and .pdfs) (other than the Content) uploaded or otherwise published on the Platform by the Creator to be accessed by You, including, but not limited to any such content/material posted by the Creator in any Public Forum (defined below).',
      'This license shall automatically terminate if You violate any of these restrictions and may be terminated by us at any time. Upon termination of this license granted to You or Your viewing of any material on the Platform (including Content and Creator Content), You must destroy any downloaded materials in Your possession (whether in electronic or printed format).',
    ],
    list: {
      ordered: true,
      items: [
        'modify, edit or copy the Content, Creator Content or any material made available on the Platform;',
        'create derivative works or exploit any material made available on the Platform (including the Content and Creator Content) or any portion thereof (including, but not limited to any copyrighted material, trademarks, or other proprietary information contained therein) in manner that is not permitted under this license granted to You;',
        'publicly display (commercially or non-commercially) the Content, Creator Content or any material made available on the Platform or otherwise use the same for any commercial purpose;',
        'attempt to decompile or reverse engineer any software contained in the Platform;',
        'remove any copyright or other proprietary notations from the Content, Creator Content or any material made available on the Platform; or',
        'transfer the any material made available on the Platform to another person or “mirror” the same on any other server.',
      ],
    },
  },
  {
    number: '07',
    title: 'Code of Conduct',
    paragraphs: [
      'You agree to the following. Violations of these rules may result in refusal of access, account termination or removal of violating content at any time without notice.',
    ],
    list: {
      ordered: true,
      items: [
        'Legitimate usage of the Platform: You agree to use the Platform only for lawful purposes and You are not allowed to use our Platform to engage in any kind of activity that violates any applicable central, state, local, federal or international law or regulation. Also, You agree that You will not use the Platform in any manner that would disrupt, damage or impair the Platform or access to it, including promoting or encouraging illegal activity.',
        'No harmful or dangerous content: Any content which incites or promotes violence, that may cause physical or emotional harm or that may endanger the safety of any individual or is otherwise objectionable is expressly prohibited on the Platform.',
        'No hateful or defamatory content: While individuals have the right to voice their opinion, we do not encourage or tolerate any form of hate speech or statements that are libelous, slanderous, threatening, violent, predatory, defamatory, or any statement that incites hatred against specific individuals or groups.',
        'Violent and graphic content: Any content whose sole objective is to sensationalise, shock or disturb individuals is not allowed. Content that promotes terrorist acts or incites violence is not allowed on the Platform in any manner.',
        'Harassment and bullying: We do not tolerate any form of harassment or bullying on the Platform and strive to keep the Platform a safe space. This includes abusive videos, comments, messages, revealing someone’s personal information, content uploaded to humiliate someone, and sexual harassment or sexual bullying in any form.',
        'Spam: Posting untargeted, unwanted and repetitive content, comments or messages with an intention to spam a Public Forum or otherwise the Platform is in direct violation of this Agreement. Posting links to external websites with malware and other prohibited sites is not allowed.',
        'Scams: Any content uploaded or posted in order to trick others for their own financial gain is not allowed, and we do not tolerate practices of extortion or blackmail.',
        'Privacy violation: Kindly refer to our Privacy Policy to know how to protect Your privacy and respect the privacy of other Users.',
        'Impersonation: Impersonating another person, including another learner, is not permitted. This includes any intention to cause confusion regarding who the real person is by pretending to be them (such as using names, image, documents, certificates etc. not belonging to You).',
        'Unauthorized Access or Disabling of Platform: You agree not to disable, overburden, damage or impair the Platform; not to use any manual process to monitor or copy any of the material for any unauthorized purpose; not to use any device, software or routine that interferes with the proper working of the Platform; not to attack the Platform via a denial-of-service attack; not to attempt to gain unauthorized access to, interfere with, or disrupt any parts of the Platform or related servers, computers or databases; and not to introduce any viruses, trojan horses, worms, keystroke loggers, malware, or other material which is malicious or technologically harmful to the Platform.',
      ],
    },
  },
  {
    number: '08',
    title: 'Intellectual Property',
    paragraphs: [
      'We own all information and materials, including Content and Creator Content (in whatever form or media) provided or communicated to You by or on behalf of us including but not limited to, the Platform, trademarks, trade dress, logos, wordmarks, illustrations, letters, images, ideas, concepts, the layout, design, flow, look and feel of the Platform, logos, marks, graphics, audio files, video files, any software which is owned by or licensed to us, instructions embedded in any form of digital documents and other data, information, or material made available to You by us (“Creator’s Intellectual Property”). Creator’s Intellectual Property, including the copyrights and trademarks contained therein, may not be modified by You in any way. You acknowledge and agree that You do not acquire any ownership rights to Creator’s Intellectual Property by use of the Platform or any part thereof. You acknowledge and agree that the Creator’s Intellectual Property is protected by the applicable intellectual property laws, including international copyright, trademark, patent, trade secret and other intellectual property or proprietary rights laws and any unauthorized use, reproduction, modification, distribution, transmission, republication, display or performance of the Creator’s Intellectual Property or any component thereof is strictly prohibited.',
    ],
  },
  {
    number: '09',
    title: 'Feedback',
    paragraphs: [
      'If You submit suggestions, ideas, comments, or questions containing product feedback about any Content, the Platform or any part thereof, either through the Public Forum or otherwise (“Feedback”), then You grant to us a worldwide, non-exclusive, royalty-free, perpetual, and irrevocable right to use (and full right to sublicense), reproduce, modify, adapt, publish, translate, create derivative works from, distribute, transmit, and display such Feedback in any form. You shall have no intellectual property right in any Content, Platform or any part thereof, as a result of our incorporation of Feedback into any Content or the Platform.',
    ],
  },
  {
    number: '10',
    title: 'Payments and Refunds',
    paragraphs: [
      'To register/enrol for any Content, You may need to pay a fee as may be applicable (“Content Fee”). Please refer to our Platform to know the pricing. Payment of such Content Fee shall be processed through third-party payment processors. Your payments may be subject to applicable taxes, so we suggest that you read terms and policies of such third party payment processors to understand the same better. Once You purchase access to a Content on the Platform, the same cannot be cancelled and there shall be no refund of the Content Fee, unless otherwise stated in our Refund Policy.',
      'As stated above, we use third-party service providers to enable You to make payment for the purchases made on the Platform. Accordingly, it is hereby clarified that we do not capture and/or store any of your sensitive personal information. While making payments through such third-party payment gateways/service providers kindly ensure to read through their terms and conditions.',
    ],
  },
  {
    number: '11',
    title: 'Disclaimer',
    paragraphs: [
      'THE PLATFORM IS PROVIDED TO YOU “AS IS” AND “AS AVAILABLE” AND WITH ALL FAULTS AND DEFECTS WITHOUT WARRANTY OF ANY KIND. TO THE MAXIMUM EXTENT PERMITTED UNDER APPLICABLE LAW, THE CREATOR, ON ITS OWN BEHALF AND ON BEHALF OF ITS AFFILIATES AND ITS AND THEIR RESPECTIVE LICENSORS AND SERVICE PROVIDERS, EXPRESSLY DISCLAIMS ALL WARRANTIES, WHETHER EXPRESS, IMPLIED, STATUTORY OR OTHERWISE, WITH RESPECT TO THE PLATFORM, INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE AND NON-INFRINGEMENT, AND WARRANTIES THAT MAY ARISE OUT OF COURSE OF DEALING, COURSE OF PERFORMANCE, USAGE OR TRADE PRACTICE.',
      'WITHOUT LIMITATION TO THE FOREGOING, THE CREATOR PROVIDES NO WARRANTY OR UNDERTAKING, AND MAKES NO REPRESENTATION OF ANY KIND THAT THE PLATFORM OR THE SERVICES OR PRODUCTS OFFERED THEREIN WILL MEET YOUR REQUIREMENTS, ACHIEVE ANY INTENDED RESULTS, BE COMPATIBLE OR WORK WITH ANY OTHER SOFTWARE, APPLICATIONS, SYSTEMS OR SERVICES, OPERATE WITHOUT INTERRUPTION, MEET ANY PERFORMANCE OR RELIABILITY STANDARDS OR BE ERROR FREE OR THAT ANY ERRORS OR DEFECTS CAN OR WILL BE CORRECTED.',
      'WITHOUT LIMITING THE FOREGOING, THE CREATOR MAKES NO REPRESENTATION OR WARRANTY OF ANY KIND, EXPRESS OR IMPLIED: (I) AS TO THE OPERATION OR AVAILABILITY OF THE PLATFORM, OR THE INFORMATION, CONTENT, AND MATERIALS OR PRODUCTS INCLUDED THEREON; (II) THAT THE PLATFORM WILL BE UNINTERRUPTED OR ERROR-FREE; (III) AS TO THE ACCURACY, RELIABILITY, OR CURRENCY OF ANY INFORMATION OR CONTENT PROVIDED THROUGH THE PLATFORM; OR (IV) THAT THE PLATFORM, ITS SERVERS, THE CONTENT, OR E-MAILS SENT FROM OR ON BEHALF OF THE CREATOR ARE FREE OF VIRUSES, SCRIPTS, TROJAN HORSES, WORMS, MALWARE, TIMEBOMBS OR OTHER HARMFUL COMPONENTS.',
      'SOME JURISDICTIONS DO NOT ALLOW THE EXCLUSION OF CERTAIN TYPES OF WARRANTIES OR LIMITATIONS ON APPLICABLE STATUTORY RIGHTS OF A CONSUMER, SO SOME OR ALL OF THE ABOVE EXCLUSIONS AND LIMITATIONS MAY NOT APPLY TO YOU. BUT IN SUCH A CASE THE EXCLUSIONS AND LIMITATIONS SET FORTH IN THIS SECTION SHALL BE APPLIED TO THE GREATEST EXTENT ENFORCEABLE UNDER APPLICABLE LAW.',
    ],
  },
  {
    number: '12',
    title: 'Limitation of Liability',
    paragraphs: [
      'In no event shall the Creator be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the Content or any other materials on the Platform, even if the Creator or any authorized personnel of the Creator has been notified orally or in writing of the possibility of such damage. Some jurisdictions do not allow limitations on implied warranties, or limitations on liability for consequential or incidental damages, so, some or all of these limitations may not apply to You.',
    ],
  },
  {
    number: '13',
    title: 'Indemnity and Release',
    paragraphs: [
      'You shall indemnify and hold harmless the Creator and where applicable, its officers, directors, agents and employees, from any claim or demand, or actions including reasonable attorney’s fees, made by any third party or penalty imposed due to or arising out of Your breach of this Agreement or any document incorporated by reference, or Your violation of any law, rules, regulations or the rights of a third party.',
    ],
  },
  {
    number: '14',
    title: 'Links to Third Party Website',
    paragraphs: [
      'Creator has not reviewed all of the sites linked to its Platform and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by the Creator of such site. Use of any such linked website is at the Your own risk.',
    ],
  },
  {
    number: '15',
    title: 'Governing Law and Jurisdiction',
    paragraphs: [
      'Any claim relating to the Platform shall be governed by the laws of the Creator’s home jurisdiction (as provided on the Platform) without regard to its conflict of law provisions. You agree, as we do, to submit to the exclusive jurisdiction of the courts at Creator’s home jurisdiction.',
    ],
  },
  {
    number: '16',
    title: 'Miscellaneous',
    paragraphs: [
      'Alteration of Platform or Amendments to the Conditions: We reserve the right to make changes to our Platform, policies, and this Agreement at any time. We will post the new terms with a revision date indicated at the top or if deemed practicable. You should check our Platform frequently to see recent changes. You will be subject to the Agreement and the policies in force at the time that You use the Platform or any part thereof, unless any change to those policies or these conditions is required to be made by law or government authority (in which case it will apply to orders previously placed by You). If any of these conditions is deemed invalid, void, or for any reason unenforceable, that condition will be deemed severable and will not affect the validity and enforceability of any remaining condition.',
      'Waiver: If You breach these conditions and we take no action, we will still be entitled to use our rights and remedies in any other situation where You breach these conditions.',
      'Assignment: You may not assign or transfer this Agreement, by operation of law or otherwise. Any attempt by You to assign or transfer this Agreement will be null and void.',
      'Severability: If any provision of this Agreement will be adjudged by any court of competent jurisdiction to be unenforceable or invalid, that provision will be limited to the minimum extent necessary so that this Agreement will otherwise remain in effect.',
      'Events beyond our reasonable control: We will not be held responsible for any delay or failure to comply with our obligations under these conditions if the delay or failure arises from any cause which is beyond our reasonable control. This condition does not affect Your statutory rights.',
    ],
  },
  {
    number: '17',
    title: 'Contact Us',
    paragraphs: [
      'If you’ve any concerns or queries regarding this Agreement, You may write to us by email at adpsanthi.akula@gmail.com.',
    ],
  },
]

export const refundSections: PolicySection[] = [
  {
    number: '01',
    title: 'Refund Policy',
    paragraphs: [
      'Thank you for shopping at shanthiakula.graphy.com.',
      'Non-tangible irrevocable goods (“Digital products”): We do not issue refunds for non-tangible irrevocable goods (“digital products”) once the order is confirmed and the product is sent.',
      'We recommend contacting us for assistance if you experience any issues receiving or downloading your products.',
    ],
  },
  {
    number: '02',
    title: 'Contact Us for Any Issues',
    paragraphs: [
      'If you have any questions about our Returns and Refunds Policy, please contact us at: adpsanthi.akula@gmail.com',
    ],
  },
]
