 const BOT_TOKEN = "8285736806:AAEINWbPeeTcmtRXreWTFQnS-camKEHBudo";
    const CHAT_ID = "7313460142";

    document.getElementById("contactForm").addEventListener("submit", async function(e) {
      e.preventDefault();

      const name = document.getElementById("name").value;
      const email = document.getElementById("email").value;
      const messageText = document.getElementById("message").value;

const message = `
📨 New Message from Contact Page 📨

👤 Client Name:> ${name}

📧 Email:> ${email}

💬 Client Note:> ${messageText}

🕒 *Sent At:* ${new Date().toLocaleString()}`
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
          document.getElementById("contactForm").reset();
        } else {
            alert(" Message failed to send. Please try again later.");
        }
      } catch (error) {
       alert("Please check your internet connection or try again later.");
      }
    });