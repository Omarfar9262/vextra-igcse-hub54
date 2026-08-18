const plans = [

    {
        id: "starter",
        name: "VEXTRA STARTER",
        price: 99,
        icon: "fa-seedling",
        description: "A strong starting point for your IGCSE journey.",
        features: [
            "Limited Past Papers",
            "Basic Quizzes",
            "Rank Up Progress",
            "XP & Achievements",
            "Basic Statistics"
        ]
    },

    {
        id: "boost",
        name: "VEXTRA BOOST",
        price: 149,
        icon: "fa-rocket",
        description: "More resources for consistent learners.",
        features: [
            "Everything in Starter",
            "Expanded Past Papers",
            "Advanced Quizzes",
            "Timed Exams",
            "Subject Progress",
            "Daily Learning Streak",
            "Performance Tracking",
            "Exam Practice Mode",
            "Progress Reports"
        ]
    },

    {
        id: "achieve",
        name: "VEXTRA ACHIEVE",
        price: 249,
        icon: "fa-trophy",
        description: "Designed for serious IGCSE preparation.",
        featured: true,
        features: [
            "Everything in Boost",
            "Personalized Targets",
            "Advanced Analytics",
            "Weak Topic Tracking",
            "Study Planner",
            "Advanced Achievements",
            "Exam Simulation",
            "Smart Revision Tools",
            "Subject Reports",
            "Progress Forecasting",
            "Priority Content",
            "Challenge Mode",
            "Revision Dashboard",
            "Premium Resources"
        ]
    },

    {
        id: "elite",
        name: "VEXTRA ELITE",
        price: 399,
        icon: "fa-crown",
        description: "Advanced tools for high-performing students.",
        features: [
            "Everything in Achieve",
            "AI Study Assistant",
            "AI Explanations",
            "AI Revision Recommendations",
            "Advanced Analytics Dashboard",
            "Leaderboards",
            "Full Past Paper Library",
            "AI Study Planner",
            "Smart Weakness Detection",
            "Advanced Exam Mode",
            "Personalized Revision",
            "Priority Features",
            "Elite Badge",
            "Exclusive Challenges",
            "Advanced Statistics",
            "Performance Forecasting",
            "Premium Study Tools",
            "Early Feature Access",
            "Elite Dashboard",
            "Unlimited Practice"
        ]
    },

    {
        id: "ultimate",
        name: "VEXTRA ULTIMATE",
        price: 599,
        icon: "fa-gem",
        description: "The complete VEXTRA learning experience.",
        features: [
            "Everything in Elite",
            "Advanced AI Study Assistant",
            "AI Generated Questions",
            "AI Revision Plans",
            "AI Exam Analysis",
            "Complete Learning Analytics",
            "Ultimate Challenges",
            "Ultimate Member Badge",
            "Unlimited Practice",
            "Advanced Mock Exams",
            "Smart Exam Recommendations",
            "Full Achievement System",
            "Premium Leaderboards",
            "Exclusive Content",
            "Early Access",
            "Advanced Performance Reports",
            "AI Weak Topic Analysis",
            "AI Learning Recommendations",
            "Premium Dashboard",
            "Priority Support",
            "Ultimate Statistics",
            "Advanced Rank Benefits",
            "Custom Study Goals",
            "Advanced Streak Rewards",
            "Premium Revision Mode",
            "Ultimate Exam Preparation",
            "Exclusive Student Events",
            "All Future Features"
        ]
    }
];


const plansGrid =
    document.getElementById("plansGrid");

const modal =
    document.getElementById("planModal");

let selectedPlan = null;


/* =========================================
   DISPLAY PLANS
========================================= */

function renderPlans() {

    plansGrid.innerHTML = "";

    plans.forEach(plan => {

        const card =
            document.createElement("div");

        card.className =
            `plan-card ${plan.featured ? "featured" : ""}`;

        card.innerHTML = `

            ${plan.featured
                ? `<div class="popular">MOST POPULAR</div>`
                : ""
            }

            <div class="plan-icon">
                <i class="fa-solid ${plan.icon}"></i>
            </div>

            <h3>${plan.name}</h3>

            <p class="plan-description">
                ${plan.description}
            </p>

            <div class="price">
                <strong>${plan.price}</strong>
                <span>EGP / MONTH</span>
            </div>

            <div class="feature-count">
                ${plan.features.length} FEATURES INCLUDED
            </div>

            <ul class="features">

                ${plan.features.map(feature => `
                    <li>
                        <i class="fa-solid fa-check"></i>
                        ${feature}
                    </li>
                `).join("")}

            </ul>

            <button
                class="choose-plan"
                data-plan="${plan.id}"
            >
                Choose Plan
            </button>
        `;

        plansGrid.appendChild(card);
    });

    document
        .querySelectorAll(".choose-plan")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const plan =
                        plans.find(
                            item =>
                            item.id ===
                            button.dataset.plan
                        );

                    openPlanModal(plan);

                }
            );

        });
}


/* =========================================
   OPEN PLAN
========================================= */

function openPlanModal(plan) {

    selectedPlan = plan;

    document.getElementById(
        "selectedPlanName"
    ).textContent = plan.name;

    document.getElementById(
        "selectedPlanPrice"
    ).textContent = plan.price;

    document.getElementById(
        "selectedPlanDescription"
    ).textContent =
        `${plan.features.length} premium features included.`;

    modal.classList.add("show");
}


/* =========================================
   CLOSE
========================================= */

document
    .getElementById("closeModal")
    .addEventListener(
        "click",
        () => {
            modal.classList.remove("show");
        }
    );


/* =========================================
   CONTINUE TO PAYMENT
========================================= */

document
    .getElementById("continuePayment")
    .addEventListener(
        "click",
        () => {

            if (!selectedPlan) return;

            localStorage.setItem(
                "vextraSelectedPlan",
                JSON.stringify(selectedPlan)
            );

            window.location.href =
                "payment.html";

        }
    );


/* =========================================
   COMPARISON TABLE
========================================= */

function renderComparison() {

    const table =
        document.getElementById(
            "comparisonTable"
        );

    const thead =
        table.querySelector("thead tr");

    const tbody =
        table.querySelector("tbody");

    plans.forEach(plan => {

        const th =
            document.createElement("th");

        th.textContent =
            plan.name.replace(
                "VEXTRA ",
                ""
            );

        thead.appendChild(th);

    });


    const allFeatures = [];

    plans.forEach(plan => {

        plan.features.forEach(feature => {

            if (!allFeatures.includes(feature)) {
                allFeatures.push(feature);
            }

        });

    });


    allFeatures.forEach(feature => {

        const row =
            document.createElement("tr");

        let html =
            `<td>${feature}</td>`;

        plans.forEach(plan => {

            const exists =
                plan.features.includes(feature);

            html += `
                <td>
                    <i class="fa-solid ${
                        exists
                        ? "fa-check check"
                        : "fa-minus cross"
                    }"></i>
                </td>
            `;

        });

        row.innerHTML = html;

        tbody.appendChild(row);
    });
}


/* =========================================
   FAQ
========================================= */

document
    .querySelectorAll(".faq-question")
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                button
                    .parentElement
                    .classList
                    .toggle("open");

            }
        );

    });


/* =========================================
   START
========================================= */

renderPlans();
renderComparison();