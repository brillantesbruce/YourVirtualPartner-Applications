const CUSTOMER_SERVICE_QUESTIONS = {
  sections: [
    "Section A: Multiple Choice",
    "Section B: Short Answer",
    "Section C: Essay Questions",
  ],
  questions: [
    {
      type: "choice",
      section: 0,
      prompt: "A customer calls the business sounding very angry and says, \"I've been waiting three weeks for my quote and no one has called me back!\" What is the FIRST thing you should do?",
      options: [
        "Explain that you are just a VA and don't know anything about the quote.",
        "Acknowledge their frustration and apologise for the experience.",
        "Tell them to calm down so you can help them.",
        "Transfer them immediately to your manager's voicemail.",
      ],
    },
    {
      type: "choice",
      section: 0,
      prompt: "In the HEARD complaint model, what does the \"A\" stand for?",
      options: [
        "Ask for their contact details.",
        "Apologise for the experience.",
        "Assess the problem.",
        "Arrange a call back.",
      ],
    },
    {
      type: "choice",
      section: 0,
      prompt: "A customer asks you a question about the business's pricing, but you are not sure of the exact answer. What is the best response?",
      options: [
        "Guess the answer so the customer feels looked after.",
        "Say, \"I don't know, I'm just the VA.\"",
        "Say, \"Let me find that out for you and I'll call you back within 30 minutes.\"",
        "Tell them to check the website.",
      ],
    },
    {
      type: "choice",
      section: 0,
      prompt: "A customer says to you: \"This is the worst service I have ever received. I'm going to call my lawyer.\" What should you do?",
      options: [
        "Argue back and explain why they are wrong.",
        "End the call immediately.",
        "Escalate to your manager immediately and document the call.",
        "Offer them a discount to make up for it.",
      ],
    },
    {
      type: "choice",
      section: 0,
      prompt: "When answering a phone call for the business, within how many rings should you answer?",
      options: [
        "One ring.",
        "Three rings.",
        "Five rings.",
        "As soon as you finish your current task.",
      ],
    },
    {
      type: "choice",
      section: 0,
      prompt: "A client emails you with a complaint about a delayed delivery. You know the courier is responsible, but the client is upset with the business. What is the best mindset to adopt?",
      options: [
        "It's not the business's fault, so you don't need to apologise.",
        "Acknowledge the feeling first, then fix the problem, regardless of whose fault it is.",
        "Forward the email to the courier and tell the client to deal with them.",
        "Wait until your manager is available to reply.",
      ],
    },
    {
      type: "choice",
      section: 0,
      prompt: "In the context of customer service, what does it mean to \"own it\"?",
      options: [
        "Take full responsibility for the error and blame yourself.",
        "Say, \"I'll look into this for you,\" and take personal responsibility for finding the answer.",
        "Ignore the problem until the customer goes away.",
        "Tell the customer exactly who in the business made the mistake.",
      ],
    },
    {
      type: "choice",
      section: 0,
      prompt: "A customer is being verbally abusive and swearing at you on the phone. What should you do?",
      options: [
        "Swear back to show them you won't be spoken to that way.",
        "Hang up immediately without saying anything.",
        "Warn them once calmly that you will end the call if the abuse continues, then end the call politely and inform your manager.",
        "Keep listening because \"the customer is always right.\"",
      ],
    },
    {
      type: "choice",
      section: 0,
      prompt: "Which of the following is an example of Australian business etiquette when writing a customer service email?",
      options: [
        "Using formal titles like \"Dear Sir/Madam\" and closing with \"Yours faithfully.\"",
        "Using first names (e.g., \"Hi Sarah,\") and a direct, clear tone.",
        "Using highly formal language like \"Kindly do the needful.\"",
        "Writing in all caps to ensure it doesn't get missed.",
      ],
    },
    {
      type: "choice",
      section: 0,
      prompt: "When taking a phone message for your manager, what information must you capture?",
      options: [
        "Only the caller's name and number.",
        "The caller's name (spelled back), number (read back), reason for the call, urgency, and best time to call back.",
        "A general summary of what they said.",
        "Tell them you will call them back and write nothing down.",
      ],
    },
    {
      type: "short",
      section: 1,
      prompt: "The HEARD Model",
      instructions: "List the five steps of the HEARD model used for handling complaints.",
      placeholder: "List the steps...",
    },
    {
      type: "short",
      section: 1,
      prompt: "The \"Swap\" Technique",
      instructions: "Complete both swaps: instead of \"I don't know,\" say...; instead of \"We can't do that,\" say...",
      placeholder: "I don't know → ...\nWe can't do that → ...",
    },
    {
      type: "short",
      section: 1,
      prompt: "Voicemail Structure",
      instructions: "You need to leave a voicemail for a client chasing an overdue invoice. List three things you must include in the message.",
      placeholder: "List items to include...",
    },
    {
      type: "short",
      section: 1,
      prompt: "Red Flags in Customer Service",
      instructions: "When should you immediately escalate a customer service issue to your manager? Name two scenarios.",
      placeholder: "Name two scenarios...",
    },
    {
      type: "short",
      section: 1,
      prompt: "The \"Follow-Up\" Rule",
      instructions: "If you tell a customer you are going to call them back by 2:00 PM, what is the golden rule you must follow?",
      placeholder: "Explain the follow-up rule...",
    },
    {
      type: "essay",
      section: 2,
      prompt: "Handling a High-Pressure Complaint",
      instructions: "A long-term client calls you in a panic. They claim they were overcharged on their last invoice and are threatening to leave the business and post a negative review online. Using the concepts from the course, explain step-by-step how you would handle this situation.",
      placeholder: "Write 1–2 paragraphs...",
    },
    {
      type: "essay",
      section: 2,
      prompt: "The Power of Proactive Communication",
      instructions: "Explain why a VA should \"own\" a problem rather than just passing it to the manager. In your answer, discuss how proactive communication (like the EOD report and the \"Swap\" technique) builds trust with a stressed business owner.",
      placeholder: "Write 1–2 paragraphs...",
    },
  ],
};

if (typeof window !== "undefined") window.CUSTOMER_SERVICE_QUESTIONS = CUSTOMER_SERVICE_QUESTIONS;
if (typeof module !== "undefined") module.exports = CUSTOMER_SERVICE_QUESTIONS;
