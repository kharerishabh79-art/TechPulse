const button = document.getElementById("colorbutton");

button.addEventListener("click", function() {
    document.body.style.backgroundColor = colors[currentcolor];
    currentcolor = (currentcolor + 1) % colors.length;  
});

const colors = ["#f4f7fb", "lightblue", "lightgreen", "lightyellow" ];

let currentcolor = 0;

fetch("https://hacker-news.firebaseio.com/v0/topstories.json")
    .then(response => response.json())
    .then(ids => {
    const storyIds = ids.slice(0, 30);

    return Promise.all(
        storyIds.map(id =>
            fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`)
                .then(response => response.json())
        )
    );
})
    .then(stories => {

        const keywords = ["AI", "technology", "programming", "software", 
            "developer", "python", "javascript", "computer",
            "machine learning"];

            const techstories = stories.filter(story => 
                story.title && 
                keywords.some(keyword => 
                    story.title.toLowerCase().includes(keyword.toLowerCase())
                )
            );

       const newsContainer = document.getElementById("news-container");

       newsContainer.textContent = "";

       if (techstories.length === 0) {
        newsContainer.textContent = "No technology-related stories found.";
        return;
       }

        techstories.forEach(story => {
            const card = document.createElement("div");
            card.className = "news-card";

            const title = document.createElement("h3");
            title.textContent = story.title;
            
            const details = document.createElement("p");
            details.textContent = `By: ${story.by} | Score: ${story.score} `;

            const link = document.createElement("a");
            link.textContent = "Read more";
            link.href = story.url || `https://news.ycombinator.com/item?id=${story.id}`;
            link.target = "_blank";
            link.rel = "noopener noreferrer";

            card.appendChild(title);
            card.appendChild(details);
            card.appendChild(link);

            newsContainer.appendChild(card);
        });
    })
    .catch(error => {
        console.log("Error:", error);

        const newsContainer = document.getElementById("news-container");
        newsContainer.textContent = "Failed to fetch stories. Please try again later.";
    });

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const fullName = document.getElementById("fullName").value;
    const email = document.getElementById("email").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;
    const emailpattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailpattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    if (!fullName || !email || !subject || !message) {
        alert("Please fill in all fields.");
        return;
    }

    alert("Thank you for your message! We will get back to you soon.");
    contactForm.reset();
});

const messageField = document.getElementById("message");
const charCount = document.getElementById("charcount");

messageField.addEventListener("input", function() {
    const currentLength = messageField.value.length;

    charCount.textContent = `${currentLength}/500 characters`;
});

const newsletterForm = document.getElementById("newsletterForm");

newsletterForm.addEventListener("submit", function(event) {
    event.preventDefault();
    
    const subscriberName = document.getElementById("subscriberName").value;
    if (!subscriberName) {
        alert("Please enter your name.");
        return;
    }

    const subscriberEmail = document.getElementById("subscriberEmail").value;
    const emailpattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;  
    if (!emailpattern.test(subscriberEmail)) {
        alert("Please enter a valid email address.");
        return;
    }
    alert("Thank you for subscribing to our newsletter!");
    newsletterForm.reset();
});