/* =====================================================
   VEXTRA IGCSE HUB
   ADVANCED PAYMENT SYSTEM
===================================================== */

const paymentMethods = {

    vodafone: {

        name: "Vodafone Cash",

        icon: "fa-mobile-screen-button",

        iconClass: "vodafone",

        account:
            "YOUR VODAFONE CASH NUMBER",

        instructions: [
            "Open your Vodafone Cash wallet.",
            "Send the exact amount shown in your order summary.",
            "Complete the transaction and keep your confirmation message.",
            "Enter the transaction/reference ID below.",
            "Upload a clear screenshot of your payment."
        ]

    },


    orange: {

        name: "Orange Cash",

        icon: "fa-mobile-screen-button",

        iconClass: "orange",

        account:
            "YOUR ORANGE CASH NUMBER",

        instructions: [
            "Open your Orange Cash wallet.",
            "Send the exact amount shown in your order summary.",
            "Complete the transaction.",
            "Enter the transaction/reference ID below.",
            "Upload a clear screenshot of your payment."
        ]

    },


    etisalat: {

        name: "e& / Etisalat Cash",

        icon: "fa-wallet",

        iconClass: "etisalat",

        account:
            "YOUR ETISALAT CASH NUMBER",

        instructions: [
            "Open your e& / Etisalat Cash wallet.",
            "Send the exact amount shown in your order summary.",
            "Complete the transaction.",
            "Enter your transaction/reference information.",
            "Upload your payment screenshot."
        ]

    },


    wepay: {

        name: "WE Pay",

        icon: "fa-wallet",

        iconClass: "wepay",

        account:
            "YOUR WE PAY NUMBER",

        instructions: [
            "Open your WE Pay wallet.",
            "Send the exact amount shown in your order summary.",
            "Complete the payment.",
            "Enter your transaction/reference ID.",
            "Upload your payment proof."
        ]

    },


    instapay: {

        name: "InstaPay",

        icon: "fa-bolt",

        iconClass: "instapay",

        account:
            "YOUR INSTAPAY ADDRESS",

        instructions: [
            "Open your InstaPay application.",
            "Send the exact amount shown in your order summary.",
            "Confirm the transfer to the VEXTRA payment account.",
            "Enter the transaction/reference information.",
            "Upload your payment screenshot."
        ]

    }

};


/* =====================================================
   LOAD SELECTED PLAN
===================================================== */

const savedPlan =
    localStorage.getItem(
        "vextraSelectedPlan"
    );


let selectedPlan = null;


if (savedPlan) {

    try {

        selectedPlan =
            JSON.parse(savedPlan);

    } catch (error) {

        console.error(
            "Invalid selected plan:",
            error
        );

    }

}


/* =====================================================
   FALLBACK PLAN
===================================================== */

if (!selectedPlan) {

    selectedPlan = {

        id: "starter",

        name: "VEXTRA STARTER",

        price: 99,

        features: []

    };

}


/* =====================================================
   DOM ELEMENTS
===================================================== */

const planName =
    document.getElementById(
        "planName"
    );

const planPrice =
    document.getElementById(
        "planPrice"
    );

const summaryPlan =
    document.getElementById(
        "summaryPlan"
    );

const summaryPrice =
    document.getElementById(
        "summaryPrice"
    );

const totalPrice =
    document.getElementById(
        "totalPrice"
    );

const featureCount =
    document.getElementById(
        "featureCount"
    );

const paymentMethodsContainer =
    document.getElementById(
        "paymentMethods"
    );

const paymentInstructions =
    document.getElementById(
        "paymentInstructions"
    );

const paymentFormCard =
    document.getElementById(
        "paymentFormCard"
    );

const instructionTitle =
    document.getElementById(
        "instructionTitle"
    );

const instructionContent =
    document.getElementById(
        "instructionContent"
    );

const selectedMethodIcon =
    document.querySelector(
        ".selected-method-icon"
    );

const paymentForm =
    document.getElementById(
        "paymentForm"
    );

const paymentProof =
    document.getElementById(
        "paymentProof"
    );

const imagePreview =
    document.getElementById(
        "imagePreview"
    );

const toast =
    document.getElementById(
        "toast"
    );

const successOverlay =
    document.getElementById(
        "successOverlay"
    );


let selectedMethod = null;


/* =====================================================
   DISPLAY PLAN
===================================================== */

function displayPlan() {

    planName.textContent =
        selectedPlan.name;

    planPrice.textContent =
        selectedPlan.price;

    summaryPlan.textContent =
        selectedPlan.name;

    summaryPrice.textContent =
        `${selectedPlan.price} EGP`;

    totalPrice.textContent =
        selectedPlan.price;

    featureCount.textContent =
        `${selectedPlan.features?.length || 0} premium features included`;

}


/* =====================================================
   SELECT PAYMENT METHOD
===================================================== */

function selectPaymentMethod(methodId) {

    const method =
        paymentMethods[methodId];

    if (!method) return;

    selectedMethod =
        methodId;


    /* REMOVE OLD SELECTION */

    document
        .querySelectorAll(
            ".payment-method"
        )
        .forEach(button => {

            button.classList.remove(
                "selected"
            );

        });


    /* SELECT CURRENT */

    const selectedButton =
        document.querySelector(
            `[data-method="${methodId}"]`
        );

    if (selectedButton) {

        selectedButton.classList.add(
            "selected"
        );

    }


    /* SHOW INSTRUCTIONS */

    paymentInstructions.classList.add(
        "show"
    );

    paymentFormCard.classList.add(
        "show"
    );


    /* HEADER */

    instructionTitle.textContent =
        method.name;

    selectedMethodIcon.innerHTML = `
        <i class="fa-solid ${method.icon}"></i>
    `;


    /* BUILD INSTRUCTIONS */

    instructionContent.innerHTML = `

        <div class="instruction-steps">

            ${method.instructions
                .map(
                    (instruction, index) => `

                    <div class="instruction-step">

                        <div class="instruction-number">
                            ${index + 1}
                        </div>

                        <p>
                            ${instruction}
                        </p>

                    </div>

                `
                )
                .join("")}

        </div>


        <div class="payment-account">

            <div>

                <span>
                    VEXTRA PAYMENT ACCOUNT
                </span>

                <strong id="paymentAccount">
                    ${method.account}
                </strong>

            </div>

            <button
                type="button"
                class="copy-account"
                id="copyAccount"
            >

                <i class="fa-solid fa-copy"></i>

                Copy

            </button>

        </div>

    `;


    /* COPY BUTTON */

    const copyButton =
        document.getElementById(
            "copyAccount"
        );


    if (copyButton) {

        copyButton.addEventListener(
            "click",
            copyPaymentAccount
        );

    }


    /* SCROLL */

    setTimeout(() => {

        paymentInstructions.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }, 150);

}


/* =====================================================
   COPY ACCOUNT
===================================================== */

function copyPaymentAccount() {

    const account =
        document.getElementById(
            "paymentAccount"
        );


    if (!account) return;


    const text =
        account.textContent.trim();


    navigator.clipboard
        .writeText(text)
        .then(() => {

            showToast(
                "Copied",
                "Payment account copied."
            );

        })
        .catch(() => {

            showToast(
                "Copy Failed",
                "Please copy the account manually."
            );

        });

}


/* =====================================================
   PAYMENT METHOD EVENTS
===================================================== */

document
    .querySelectorAll(
        ".payment-method"
    )
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                selectPaymentMethod(
                    button.dataset.method
                );

            }
        );

    });


/* =====================================================
   IMAGE PREVIEW
===================================================== */

paymentProof.addEventListener(
    "change",
    function () {

        const file =
            this.files[0];


        imagePreview.innerHTML =
            "";


        if (!file) return;


        /* FILE TYPE */

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];


        if (
            !allowedTypes.includes(
                file.type
            )
        ) {

            showToast(
                "Invalid File",
                "Please upload PNG, JPG or WEBP."
            );

            this.value = "";

            return;

        }


        /* FILE SIZE */

        const maxSize =
            5 * 1024 * 1024;


        if (file.size > maxSize) {

            showToast(
                "File Too Large",
                "Maximum screenshot size is 5 MB."
            );

            this.value = "";

            return;

        }


        const reader =
            new FileReader();


        reader.onload =
            function (event) {

                const image =
                    document.createElement(
                        "img"
                    );

                image.src =
                    event.target.result;

                image.alt =
                    "Payment proof preview";

                imagePreview.appendChild(
                    image
                );

            };


        reader.readAsDataURL(file);

    }
);


/* =====================================================
   GENERATE REQUEST ID
===================================================== */

function generateRequestId() {

    const timestamp =
        Date.now()
            .toString()
            .slice(-6);


    const random =
        Math.floor(
            1000 +
            Math.random() * 9000
        );


    return `VEX-${timestamp}-${random}`;

}


/* =====================================================
   GET USER INFORMATION
===================================================== */

function getUserInformation() {

    return {

        name:
            document
                .getElementById(
                    "studentName"
                )
                .value
                .trim(),

        email:
            document
                .getElementById(
                    "studentEmail"
                )
                .value
                .trim(),

        phone:
            document
                .getElementById(
                    "studentPhone"
                )
                .value
                .trim(),

        transactionId:
            document
                .getElementById(
                    "transactionId"
                )
                .value
                .trim(),

        paymentDate:
            document
                .getElementById(
                    "paymentDate"
                )
                .value,

        notes:
            document
                .getElementById(
                    "paymentNotes"
                )
                .value
                .trim()

    };

}


/* =====================================================
   VALIDATE PHONE
===================================================== */

function validateEgyptianPhone(phone) {

    const cleaned =
        phone.replace(
            /[\s-]/g,
            ""
        );


    return /^(01)(0|1|2|5)[0-9]{8}$/.test(
        cleaned
    );

}


/* =====================================================
   CREATE PAYMENT REQUEST
===================================================== */

function createPaymentRequest(
    user,
    requestId,
    proofData
) {

    return {

        id: requestId,

        createdAt:
            new Date().toISOString(),

        status:
            "pending",

        plan: {

            id:
                selectedPlan.id,

            name:
                selectedPlan.name,

            price:
                selectedPlan.price

        },

        payment: {

            method:
                selectedMethod,

            methodName:
                paymentMethods[
                    selectedMethod
                ].name,

            transactionId:
                user.transactionId,

            paymentDate:
                user.paymentDate

        },

        customer: {

    name: user.name,

    email: user.email,

    phone: user.phone

},

account: {

    email: user.email,

    requestedPlan: selectedPlan.id,

    requestedPlanName: selectedPlan.name,

    accountStatus: "pending"

},

        notes:
            user.notes,

        proof:
            proofData

    };

}


/* =====================================================
   STORE PAYMENT REQUEST
===================================================== */

function savePaymentRequest(
    request
) {

    const storageKey =
        "vextraPaymentRequests";


    let requests = [];


    try {

        const saved =
            localStorage.getItem(
                storageKey
            );


        if (saved) {

            requests =
                JSON.parse(saved);

        }

    } catch (error) {

        requests = [];

    }


    requests.unshift(
        request
    );


    localStorage.setItem(
        storageKey,
        JSON.stringify(requests)
    );

}


/* =====================================================
   SUBMIT PAYMENT
===================================================== */

paymentForm.addEventListener(
    "submit",
    async function (event) {

        event.preventDefault();


        /* METHOD */

        if (!selectedMethod) {

            showToast(
                "Payment Method Required",
                "Please choose a payment method."
            );

            return;

        }


        /* USER */

        const user =
            getUserInformation();

localStorage.setItem(
    "vextraCurrentUserEmail",
    user.email.trim().toLowerCase()
);




        /* PHONE */

        if (
            !validateEgyptianPhone(
                user.phone
            )
        ) {

            showToast(
                "Invalid Phone",
                "Please enter a valid Egyptian mobile number."
            );

            return;

        }


        /* PAYMENT DATE */

        if (!user.paymentDate) {

            showToast(
                "Date Required",
                "Please enter your payment date."
            );

            return;

        }


        /* PROOF */

        const proofFile =
            paymentProof.files[0];


        if (!proofFile) {

            showToast(
                "Payment Proof Required",
                "Please upload your payment screenshot."
            );

            return;

        }


        /* SUBMIT BUTTON */

        const submitButton =
            document.getElementById(
                "submitPayment"
            );


        submitButton.disabled =
            true;


        submitButton.innerHTML = `

            <i class="fa-solid fa-spinner fa-spin"></i>

            <span>
                Submitting...
            </span>

        `;


        try {

            /*
             * Read proof locally.
             *
             * IMPORTANT:
             * This is suitable for a prototype/localStorage
             * version. For a real public website, proof images
             * should be uploaded to a secure server/backend.
             */

            const proofData =
                await readFileAsDataURL(
                    proofFile
                );


            const requestId =
                generateRequestId();


            const request =
                createPaymentRequest(
                    user,
                    requestId,
                    {
                        fileName:
                            proofFile.name,

                        fileType:
                            proofFile.type,

                        fileSize:
                            proofFile.size,

                        data:
                            proofData
                    }
                );


            savePaymentRequest(
                request
            );


            /* SHOW SUCCESS */

            showSuccessModal(
                request
            );


            /* RESET BUTTON */

            submitButton.disabled =
                false;

            submitButton.innerHTML = `

                <span>
                    Submit Payment for Verification
                </span>

                <i class="fa-solid fa-arrow-right"></i>

            `;


        } catch (error) {

            console.error(
                "Payment submission error:",
                error
            );


            showToast(
                "Submission Error",
                "Something went wrong. Please try again."
            );


            submitButton.disabled =
                false;

            submitButton.innerHTML = `

                <span>
                    Submit Payment for Verification
                </span>

                <i class="fa-solid fa-arrow-right"></i>

            `;

        }

    }
);


/* =====================================================
   FILE READER
===================================================== */

function readFileAsDataURL(file) {

    return new Promise(
        (resolve, reject) => {

            const reader =
                new FileReader();


            reader.onload =
                () => resolve(
                    reader.result
                );


            reader.onerror =
                () => reject(
                    new Error(
                        "Could not read file."
                    )
                );


            reader.readAsDataURL(
                file
            );

        }
    );

}


/* =====================================================
   SUCCESS MODAL
===================================================== */

function showSuccessModal(
    request
) {

    document.getElementById(
        "generatedOrderId"
    ).textContent =
        request.id;


    document.getElementById(
        "successPlan"
    ).textContent =
        request.plan.name;


    document.getElementById(
        "successAmount"
    ).textContent =
        `${request.plan.price} EGP`;


    successOverlay.classList.add(
        "show"
    );

}


/* =====================================================
   SUCCESS BUTTON
===================================================== */

document
    .getElementById(
        "successDone"
    )
    .addEventListener(
        "click",
        () => {

            window.location.href =
                "pro.html";

        }
    );


/* =====================================================
   CHANGE PLAN
===================================================== */

document
    .getElementById(
        "changePlan"
    )
    .addEventListener(
        "click",
        () => {

            window.location.href =
                "pro.html";

        }
    );


/* =====================================================
   SUPPORT
===================================================== */

document
    .getElementById(
        "contactSupport"
    )
    .addEventListener(
        "click",
        () => {

            /*
             * Replace this with your real support page,
             * WhatsApp link, email system, or contact page.
             */

            window.location.href =
                "index.html#contact";

        }
    );


/* =====================================================
   TOAST
===================================================== */

let toastTimeout;


function showToast(
    title,
    message
) {

    document.getElementById(
        "toastTitle"
    ).textContent =
        title;


    document.getElementById(
        "toastMessage"
    ).textContent =
        message;


    toast.classList.add(
        "show"
    );


    clearTimeout(
        toastTimeout
    );


    toastTimeout =
        setTimeout(
            () => {

                toast.classList.remove(
                    "show"
                );

            },
            3500
        );

}


/* =====================================================
   SET TODAY AS DEFAULT PAYMENT DATE
===================================================== */

function setPaymentDate() {

    const today =
        new Date()
            .toISOString()
            .split("T")[0];


    document.getElementById(
        "paymentDate"
    ).value =
        today;

}


/* =====================================================
   INITIALIZE
===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        displayPlan();

        setPaymentDate();

    }
);


/* =====================================================
   VEXTRA PAYMENT ASSISTANT
   NO DATABASE REQUIRED
===================================================== */


/* =====================================================
   CHAT ELEMENTS
===================================================== */

const paymentChatbot =
    document.getElementById("paymentChatbot");

const openPaymentChat =
    document.getElementById("openPaymentChat");

const closePaymentChat =
    document.getElementById("closePaymentChat");

const chatbotMessages =
    document.getElementById("chatbotMessages");

const chatbotInput =
    document.getElementById("chatbotInput");

const chatbotSend =
    document.getElementById("chatbotSend");


/* =====================================================
   CHAT STATE
===================================================== */

let chatStep = "start";

let chatData = {

    name: "",
    email: "",
    phone: "",
    method: "",
    transactionId: "",
    paymentDate: "",
    amount: "",
    requestId: ""

};


/* =====================================================
   OPEN CHAT
===================================================== */

openPaymentChat.addEventListener(
    "click",
    () => {

        paymentChatbot.classList.add("show");

        openPaymentChat.style.display = "none";


        if (
            chatbotMessages.children.length === 0
        ) {

            startPaymentChat();

        }

    }
);


/* =====================================================
   CLOSE CHAT
===================================================== */

closePaymentChat.addEventListener(
    "click",
    () => {

        paymentChatbot.classList.remove("show");

        openPaymentChat.style.display = "flex";

    }
);


/* =====================================================
   ADD BOT MESSAGE
===================================================== */

function addBotMessage(message) {

    const wrapper =
        document.createElement("div");

    wrapper.className =
        "chat-message bot";


    wrapper.innerHTML = `

        <div class="chat-bubble">
            ${message}
        </div>

    `;


    chatbotMessages.appendChild(wrapper);

    scrollChat();

}


/* =====================================================
   ADD USER MESSAGE
===================================================== */

function addUserMessage(message) {

    const wrapper =
        document.createElement("div");

    wrapper.className =
        "chat-message user";


    wrapper.innerHTML = `

        <div class="chat-bubble">
            ${escapeChatText(message)}
        </div>

    `;


    chatbotMessages.appendChild(wrapper);

    scrollChat();

}


/* =====================================================
   ESCAPE USER TEXT
===================================================== */

function escapeChatText(text) {

    return String(text)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}


/* =====================================================
   SCROLL CHAT
===================================================== */

function scrollChat() {

    chatbotMessages.scrollTop =
        chatbotMessages.scrollHeight;

}


/* =====================================================
   START CHAT
===================================================== */

function startPaymentChat() {

    chatStep = "name";


    addBotMessage(
        "Hello! 👋<br><br>" +
        "I'm the <strong>VEXTRA Payment Assistant</strong>.<br><br>" +
        "I'll help you prepare your payment verification " +
        "message for the VEXTRA admin."
    );


    setTimeout(() => {

        addBotMessage(
            "First, please enter your <strong>full name</strong>."
        );

        chatbotInput.focus();

    }, 600);

}


/* =====================================================
   SEND MESSAGE
===================================================== */

function sendChatMessage() {

    const value =
        chatbotInput.value.trim();


    if (!value) {

        return;

    }


    addUserMessage(value);


    chatbotInput.value = "";


    processChatAnswer(value);

}


/* =====================================================
   ENTER KEY
===================================================== */

chatbotInput.addEventListener(
    "keydown",
    function(event) {

        if (
            event.key === "Enter"
        ) {

            event.preventDefault();

            sendChatMessage();

        }

    }
);


/* =====================================================
   SEND BUTTON
===================================================== */

chatbotSend.addEventListener(
    "click",
    sendChatMessage
);


/* =====================================================
   PROCESS CHAT
===================================================== */

function processChatAnswer(value) {


    /* NAME */

    if (
        chatStep === "name"
    ) {

        chatData.name =
            value;

        chatStep =
            "email";


        setTimeout(() => {

            addBotMessage(
                "Great! 👍<br><br>" +
                "Now enter your <strong>email address</strong>."
            );

            chatbotInput.focus();

        }, 400);

        return;

    }


    /* EMAIL */

    if (
        chatStep === "email"
    ) {

        if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
        ) {

            setTimeout(() => {

                addBotMessage(
                    "⚠️ That doesn't look like a valid email address. " +
                    "Please enter it again."
                );

                chatbotInput.focus();

            }, 300);

            return;

        }


        chatData.email =
            value;

        chatStep =
            "phone";


        setTimeout(() => {

            addBotMessage(
                "Thanks! 📧<br><br>" +
                "Now enter your <strong>Egyptian phone number</strong>."
            );

            chatbotInput.focus();

        }, 400);

        return;

    }


    /* PHONE */

    if (
        chatStep === "phone"
    ) {

        if (
            !validateEgyptianPhone(value)
        ) {

            setTimeout(() => {

                addBotMessage(
                    "⚠️ Please enter a valid Egyptian mobile number, " +
                    "for example: <strong>01012345678</strong>."
                );

                chatbotInput.focus();

            }, 300);

            return;

        }


        chatData.phone =
            value;

        chatStep =
            "method";


        setTimeout(() => {

            addBotMessage(
                "Perfect! 📱<br><br>" +
                "Which payment method did you use?"
            );


            addPaymentMethodOptions();

        }, 400);

        return;

    }


    /* TRANSACTION ID */

    if (
        chatStep === "transaction"
    ) {

        if (
            value.length < 3
        ) {

            setTimeout(() => {

                addBotMessage(
                    "⚠️ Please enter the transaction/reference ID."
                );

                chatbotInput.focus();

            }, 300);

            return;

        }


        chatData.transactionId =
            value;

        chatStep =
            "date";


        setTimeout(() => {

            addBotMessage(
                "Got it! 🔢<br><br>" +
                "Now enter the <strong>payment date</strong>.<br>" +
                "Example: <strong>18/08/2026</strong>"
            );

            chatbotInput.focus();

        }, 400);

        return;

    }


    /* DATE */

    if (
        chatStep === "date"
    ) {

        chatData.paymentDate =
            value;

        chatStep =
            "finish";


        setTimeout(() => {

            showPaymentSummary();

        }, 400);

        return;

    }

}


/* =====================================================
   PAYMENT METHOD OPTIONS
===================================================== */

function addPaymentMethodOptions() {

    const wrapper =
        document.createElement("div");

    wrapper.className =
        "chat-message bot";


    wrapper.innerHTML = `

        <div class="chat-bubble">

            <div class="chat-options">

                <button
                    type="button"
                    class="chat-option"
                    data-method="vodafone"
                >
                    📱 Vodafone Cash
                </button>

                <button
                    type="button"
                    class="chat-option"
                    data-method="orange"
                >
                    🟠 Orange Cash
                </button>

                <button
                    type="button"
                    class="chat-option"
                    data-method="etisalat"
                >
                    💳 e& / Etisalat Cash
                </button>

                <button
                    type="button"
                    class="chat-option"
                    data-method="wepay"
                >
                    💳 WE Pay
                </button>

                <button
                    type="button"
                    class="chat-option"
                    data-method="instapay"
                >
                    ⚡ InstaPay
                </button>

            </div>

        </div>

    `;


    chatbotMessages.appendChild(wrapper);


    wrapper
        .querySelectorAll(".chat-option")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const methodId =
                        button.dataset.method;

                    const method =
                        paymentMethods[methodId];


                    chatData.method =
                        method.name;


                    addUserMessage(
                        method.name
                    );


                    chatStep =
                        "transaction";


                    setTimeout(() => {

                        addBotMessage(
                            "Excellent. 💳<br><br>" +
                            "Please enter your " +
                            "<strong>Transaction / Reference ID</strong>."
                        );

                        chatbotInput.focus();

                    }, 400);

                }
            );

        });


    scrollChat();

}


/* =====================================================
   PAYMENT SUMMARY
===================================================== */

function showPaymentSummary() {

    chatData.amount =
        selectedPlan.price;


    chatData.requestId =
        generateRequestId();


    addBotMessage(

        "Perfect! ✅ I've collected the information " +
        "needed for your payment verification.<br><br>" +

        "<strong>Student:</strong> " +
        escapeChatText(chatData.name) +
        "<br>" +

        "<strong>Method:</strong> " +
        escapeChatText(chatData.method) +
        "<br>" +

        "<strong>Transaction ID:</strong> " +
        escapeChatText(chatData.transactionId) +
        "<br>" +

        "<strong>Amount:</strong> " +
        chatData.amount +
        " EGP<br>" +

        "<strong>Date:</strong> " +
        escapeChatText(chatData.paymentDate) +
        "<br><br>" +

        "Press the button below to send these details " +
        "directly to the VEXTRA admin through WhatsApp."

    );


    const wrapper =
        document.createElement("div");

    wrapper.className =
        "chat-message bot";


    wrapper.innerHTML = `

        <div class="chat-bubble">

            <button
                type="button"
                id="sendPaymentToAdmin"
                style="
                    width:100%;
                    padding:12px;
                    border:none;
                    border-radius:10px;
                    background:#25D366;
                    color:white;
                    font-weight:700;
                    cursor:pointer;
                "
            >

                <i class="fa-brands fa-whatsapp"></i>

                Send Payment to VEXTRA Admin

            </button>

        </div>

    `;


    chatbotMessages.appendChild(wrapper);


    document
        .getElementById("sendPaymentToAdmin")
        .addEventListener(
            "click",
            sendPaymentToAdmin
        );


    scrollChat();

}


/* =====================================================
   SEND TO ADMIN
===================================================== */

function sendPaymentToAdmin() {

    const whatsappNumber =
        "201099809235";


    const message =

`*VEXTRA PAYMENT VERIFICATION*

━━━━━━━━━━━━━━━━━━

*Payment Request ID:*
${chatData.requestId}

*Student Name:*
${chatData.name}

*Email:*
${chatData.email}

*Phone:*
${chatData.phone}

*Payment Method:*
${chatData.method}

*Transaction / Reference ID:*
${chatData.transactionId}

*Payment Date:*
${chatData.paymentDate}

*Amount:*
${chatData.amount} EGP

━━━━━━━━━━━━━━━━━━

Please verify this payment request.

Sent through VEXTRA Payment Assistant.`;


    const whatsappURL =
        "https://wa.me/" +
        whatsappNumber +
        "?text=" +
        encodeURIComponent(message);


    window.open(
        whatsappURL,
        "_blank"
    );


    addBotMessage(

        `<div class="chat-success">

            ✅ <strong>Payment message prepared!</strong>

            <br><br>

            WhatsApp has been opened with your
            payment information.

            <br><br>

            Please press <strong>Send</strong> in WhatsApp
            to complete the submission.

        </div>`

    );

}

/* =====================================================
   VEXTRA PLAN ACCOUNT SYSTEM
===================================================== */

function saveCurrentUserPlan(email, plan) {

    if (!email || !plan) return;

    const normalizedEmail =
        email.trim().toLowerCase();

    const accountData = {

        email: normalizedEmail,

        planId: plan.id,

        planName: plan.name,

        price: plan.price,

        status: "pending",

        activatedAt: null,

        expiresAt: null

    };

    localStorage.setItem(

        `vextraUserPlan_${normalizedEmail}`,

        JSON.stringify(accountData)

    );

}


/* =====================================================
   CHECK CURRENT USER PLAN
===================================================== */

function getUserPlan(email) {

    if (!email) return null;

    const normalizedEmail =
        email.trim().toLowerCase();

    const saved =
        localStorage.getItem(
            `vextraUserPlan_${normalizedEmail}`
        );

    if (!saved) return null;

    try {

        return JSON.parse(saved);

    } catch (error) {

        console.error(
            "Could not read user plan:",
            error
        );

        return null;

    }

}


/* =====================================================
   SAVE REQUESTED PLAN
===================================================== */

function registerRequestedPlan() {

    const email =
        document
            .getElementById("studentEmail")
            ?.value
            ?.trim()
            ?.toLowerCase();

    if (!email) return;

    saveCurrentUserPlan(

        email,

        {

            id:
                selectedPlan.id,

            name:
                selectedPlan.name,

            price:
                selectedPlan.price

        }

    );

}