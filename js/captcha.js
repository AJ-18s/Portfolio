document.addEventListener("DOMContentLoaded", () => {
    const resumeBtn = document.getElementById("resumeBtn");
    const modal = document.getElementById("captchaModal");
    const captchaGrid = document.getElementById("captchaGrid");
    const captchaPrompt = document.getElementById("captchaPrompt");
    const closeBtn = document.getElementById("captchaClose");

    const icons = [
        { src: "🤖", type: "robot" },
        { src: "☁️", type: "cloud" },
        { src: "🔒", type: "lock" },
        { src: "💡", type: "idea" },
        { src: "💻", type: "computer" },
        { src: "📱", type: "phone" },
        { src: "🛰️", type: "satellite" },
        { src: "🔧", type: "tool" }
    ];

    let correctIcon;
    let attempts = 0;
    const maxAttempts = 3;
    const cooldown = 2000; // 2 seconds

    // Add refresh button dynamically
    const refreshBtn = document.createElement("button");
    refreshBtn.textContent = "🔄 Refresh";
    refreshBtn.classList.add("captcha-refresh");
    refreshBtn.addEventListener("click", generateCaptcha);
    captchaGrid.parentElement.appendChild(refreshBtn);

    resumeBtn.addEventListener("click", () => {
        attempts = 0;
        generateCaptcha();
        modal.classList.remove("hidden");
    });

    closeBtn.addEventListener("click", () => modal.classList.add("hidden"));

    function generateCaptcha() {
        captchaGrid.innerHTML = "";

        // Random target
        const targetIndex = Math.floor(Math.random() * icons.length);
        correctIcon = icons[targetIndex];

        captchaPrompt.textContent = `Select the ${correctIcon.type} icon to verify`;

        // Random grid size 6-8 icons
        const numIcons = Math.floor(Math.random() * 3) + 6;
        const otherIcons = icons.filter(i => i.type !== correctIcon.type)
            .sort(() => Math.random() - 0.5)
            .slice(0, numIcons - 1);

        const captchaIcons = [...otherIcons, correctIcon].sort(() => Math.random() - 0.5);

        captchaIcons.forEach(icon => {
            const div = document.createElement("div");
            div.classList.add("captcha-item");
            div.textContent = icon.src;

            div.addEventListener("mouseenter", () => div.classList.add("hover"));
            div.addEventListener("mouseleave", () => div.classList.remove("hover"));

            div.addEventListener("click", () => validate(icon));
            captchaGrid.appendChild(div);
        });
    }

    function validate(selected) {
        if (selected.type === correctIcon.type) {
            captchaPrompt.textContent = "✅ Verified!";
            modal.classList.add("hidden");

            // Simulate secure token for verification
            const token = Math.random().toString(36).substring(2, 10);
            console.log("CAPTCHA Token:", token);

            window.open("assets/AJShruthiswaran.pdf", "_blank");
        } else {
            attempts++;
            captchaPrompt.textContent = `❌ Incorrect! Attempts left: ${maxAttempts - attempts}`;
            captchaGrid.classList.add("shake");

            setTimeout(() => {
                captchaGrid.classList.remove("shake");

                if (attempts >= maxAttempts) {
                    captchaPrompt.textContent = "⚠️ Too many attempts! Please wait...";
                    captchaGrid.querySelectorAll(".captcha-item").forEach(div => div.removeEventListener("click", validate));
                    setTimeout(() => {
                        attempts = 0;
                        generateCaptcha();
                    }, cooldown);
                } else {
                    generateCaptcha();
                }
            }, 800);
        }
    }
});
