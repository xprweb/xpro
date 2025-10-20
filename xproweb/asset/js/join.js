
const BOT_TOKEN = "8345323915:AAE7uhBylb2Eo-492WaBvilVg2q-3Se75VI";
const CHAT_ID = "7313460142";

document.getElementById("job").addEventListener("submit", async function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const tel = document.getElementById("tel").value;
  const level = document.getElementById("level").value;
  const skill = document.getElementById("skill").value;
  const web = document.getElementById("web").value;
  const experience = document.getElementById("experience").value;
  const presented = document.getElementById("presented").value;
const message = `
📨 *New Candidate Application Submitted!* 📨

🔹 Candidate Information
👤 Full Name: (${name})
📧 Email Address: (${email})
📞 Phone Number: (${tel})
🎓 Academic Level: (${level})
💻 Skills & Expertise: (${skill})
🌐 Portfolio / Website: (${web})

🔹 Professional Background
🕒 Years of Experience: (${experience})
📝 Submitted Projects / Work Samples: ( ${presented} )

⚡ Action Required: Please review this candidate's application carefully and take the necessary next steps.

🕒 Date & Time of Submission: ${new Date().toLocaleString()}`
;

  try {
    const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: message,
        parse_mode: "Markdown"
      })
    });

    if (response.ok) {
    alert(" Your message has been sent successfully! Thank you for reaching out.");
      document.getElementById("job").reset();
    } else {
         alert(" Message failed to send. Please try again later.");
    }
  } catch (error) {
    alert("Please check your internet connection or try again later.");
    console.error(error);
  }
});