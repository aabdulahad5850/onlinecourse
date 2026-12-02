document.addEventListener("DOMContentLoaded", () => {
    const preloader = document.getElementById("preloader");
    if (preloader) {
        setTimeout(() => {
            preloader.classList.add("hidden");
        }, 880);
    }

    const body = document.body;
    const themeToggleBtn = document.getElementById("themeToggleBtn");
    const themeIcon = document.getElementById("themeIcon");

    if (themeToggleBtn && themeIcon) {
        themeToggleBtn.addEventListener("click", () => {
            body.classList.toggle("light-theme");
            if (body.classList.contains("light-theme")) {
                themeIcon.classList.remove("fa-sun");
                themeIcon.classList.add("fa-moon");
            } else {
                themeIcon.classList.remove("fa-moon");
                themeIcon.classList.add("fa-sun");
            }
        });
    }

    const revealSections = document.querySelectorAll(".reveal-on-scroll");
    if ("IntersectionObserver" in window && revealSections.length > 0) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("revealed");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1 }
        );
        revealSections.forEach((sec) => {
            observer.observe(sec);
        });
    } else {
        revealSections.forEach((sec) => sec.classList.add("revealed"));
    }

    const counters = document.querySelectorAll(".box54, .box57, .box60");
    counters.forEach((counter) => {
        const target = parseInt(counter.getAttribute("data-target"), 10);
        if (Number.isNaN(target)) {
            return;
        }
        let current = 0;
        const step = Math.max(1, Math.ceil(target / 45));
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                counter.textContent = target;
                clearInterval(timer);
            } else {
                counter.textContent = current;
            }
        }, 26);
    });

    function runButtonLoading(button, doneText, callback) {
        if (!button || button.dataset.busy === "true") {
            return;
        }
        button.dataset.busy = "true";
        const originalText = button.textContent;
        button.textContent = "Loading...";
        setTimeout(() => {
            button.textContent = doneText;
            if (typeof callback === "function") {
                callback();
            }
            setTimeout(() => {
                button.textContent = originalText;
                button.dataset.busy = "false";
            }, 1400);
        }, 2400);
    }

    const drawerBackdrop = document.getElementById("drawerBackdrop");
    const wishlistDrawer = document.getElementById("wishlistDrawer");
    const cartDrawer = document.getElementById("cartDrawer");
    const openWishlistBtn = document.getElementById("openWishlistBtn");
    const closeWishlistBtn = document.getElementById("closeWishlistBtn");
    const openCartBtn = document.getElementById("openCartBtn");
    const closeCartBtn = document.getElementById("closeCartBtn");

    function closeAllDrawers() {
        if (wishlistDrawer) {
            wishlistDrawer.classList.remove("open");
        }
        if (cartDrawer) {
            cartDrawer.classList.remove("open");
        }
        if (drawerBackdrop) {
            drawerBackdrop.classList.remove("active");
        }
    }

    if (openWishlistBtn && wishlistDrawer && drawerBackdrop) {
        openWishlistBtn.addEventListener("click", () => {
            closeAllDrawers();
            wishlistDrawer.classList.add("open");
            drawerBackdrop.classList.add("active");
        });
    }

    if (openCartBtn && cartDrawer && drawerBackdrop) {
        openCartBtn.addEventListener("click", () => {
            closeAllDrawers();
            cartDrawer.classList.add("open");
            drawerBackdrop.classList.add("active");
        });
    }

    if (closeWishlistBtn) {
        closeWishlistBtn.addEventListener("click", closeAllDrawers);
    }
    if (closeCartBtn) {
        closeCartBtn.addEventListener("click", closeAllDrawers);
    }
    if (drawerBackdrop) {
        drawerBackdrop.addEventListener("click", closeAllDrawers);
    }

    const coursesData = {
        c1: { title: "Full-Stack Systems Engineering", price: 89, tag: "Backend" },
        c2: { title: "Interface Architecture & Motion", price: 74, tag: "Frontend" },
        c3: { title: "Applied Data & Neural Pipelines", price: 95, tag: "Data & AI" },
        c4: { title: "Cloud Infrastructure & DevOps", price: 82, tag: "Backend" }
    };

    let savedIds = [];
    let cartIds = [];

    const wishlistItemsEl = document.getElementById("wishlistItems");
    const wishlistCountEl = document.getElementById("wishlistCount");
    const cartItemsEl = document.getElementById("cartItems");
    const cartCountEl = document.getElementById("cartCount");
    const cartDrawerBadgeEl = document.getElementById("cartDrawerBadge");
    const cartTotalEl = document.getElementById("cartTotal");

    function renderWishlist() {
        if (!wishlistItemsEl || !wishlistCountEl) {
            return;
        }
        wishlistCountEl.textContent = savedIds.length;
        wishlistItemsEl.innerHTML = "";
        if (savedIds.length === 0) {
            wishlistItemsEl.innerHTML = "<p style=\"color:#9cb9cc;font-size:0.9rem;\">No saved courses yet.</p>";
            return;
        }
        savedIds.forEach((id) => {
            const item = coursesData[id];
            if (!item) {
                return;
            }
            const row = document.createElement("div");
            row.style.cssText = "padding:14px 16px;border:1px solid #223d58;border-radius:11px;display:flex;justify-content:space-between;align-items:center;gap:12px;";
            row.innerHTML = `<div><strong style="display:block;font-size:0.92rem;">${item.title}</strong><span style="color:#38bdf8;font-size:0.84rem;font-weight:600;">$${item.price}.00</span></div><button type="button" data-remove-save="${id}" style="padding:7px 11px;border-radius:7px;border:1px solid #284766;background:transparent;color:inherit;cursor:pointer;font-size:0.8rem;">Remove</button>`;
            wishlistItemsEl.appendChild(row);
        });

        wishlistItemsEl.querySelectorAll("[data-remove-save]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const targetId = btn.getAttribute("data-remove-save");
                savedIds = savedIds.filter((item) => item !== targetId);
                const cardBtn = document.querySelector(`[data-save="${targetId}"]`);
                if (cardBtn) {
                    cardBtn.classList.remove("saved");
                }
                renderWishlist();
            });
        });
    }

    function renderCart() {
        if (!cartItemsEl || !cartCountEl || !cartTotalEl) {
            return;
        }
        cartCountEl.textContent = cartIds.length;
        if (cartDrawerBadgeEl) {
            cartDrawerBadgeEl.textContent = `${cartIds.length} ${cartIds.length === 1 ? "item" : "items"}`;
        }
        cartItemsEl.innerHTML = "";
        let total = 0;
        if (cartIds.length === 0) {
            cartItemsEl.innerHTML = "<p style=\"color:#9cb9cc;font-size:0.9rem;\">Your enrollment bag is empty.</p>";
            cartTotalEl.textContent = "$0.00";
            return;
        }
        cartIds.forEach((id) => {
            const item = coursesData[id];
            if (!item) {
                return;
            }
            total += item.price;
            const row = document.createElement("div");
            row.style.cssText = "padding:15px 16px;border:1px solid #223d58;border-radius:11px;display:flex;justify-content:space-between;align-items:center;gap:12px;";
            row.innerHTML = `<div><span style="display:inline-block;font-size:0.7rem;font-weight:700;color:#38bdf8;letter-spacing:0.08em;text-transform:uppercase;margin-bottom:3px;">${item.tag}</span><strong style="display:block;font-size:0.94rem;">${item.title}</strong><span style="color:#9cb9cc;font-size:0.84rem;">$${item.price}.00</span></div><button type="button" data-remove-cart="${id}" style="padding:7px 11px;border-radius:7px;border:1px solid #284766;background:transparent;color:inherit;cursor:pointer;font-size:0.8rem;">Remove</button>`;
            cartItemsEl.appendChild(row);
        });
        cartTotalEl.textContent = `$${total.toFixed(2)}`;

        cartItemsEl.querySelectorAll("[data-remove-cart]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const targetId = btn.getAttribute("data-remove-cart");
                cartIds = cartIds.filter((item) => item !== targetId);
                renderCart();
            });
        });
    }

    renderWishlist();
    renderCart();

    document.querySelectorAll("[data-save]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-save");
            if (savedIds.includes(id)) {
                savedIds = savedIds.filter((item) => item !== id);
                btn.classList.remove("saved");
            } else {
                savedIds.push(id);
                btn.classList.add("saved");
            }
            renderWishlist();
        });
    });

    document.querySelectorAll("[data-enroll]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-enroll");
            runButtonLoading(btn, "Enrolled", () => {
                if (!cartIds.includes(id)) {
                    cartIds.push(id);
                    renderCart();
                }
            });
        });
    });

    const checkoutBtn = document.getElementById("checkoutBtn");
    if (checkoutBtn) {
        checkoutBtn.addEventListener("click", () => {
            if (cartIds.length === 0) {
                return;
            }
            runButtonLoading(checkoutBtn, "Confirmed", () => {
                cartIds = [];
                renderCart();
                closeAllDrawers();
            });
        });
    }

    const heroDemoBtn = document.getElementById("heroDemoBtn");
    if (heroDemoBtn) {
        heroDemoBtn.addEventListener("click", () => {
            runButtonLoading(heroDemoBtn, "Opened", () => {
                const lessonsSection = document.getElementById("lessons");
                if (lessonsSection) {
                    lessonsSection.scrollIntoView({ behavior: "smooth" });
                }
            });
        });
    }

    const filterButtons = document.querySelectorAll("[data-filter]");
    const courseCards = document.querySelectorAll("#courseGrid article");

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            filterButtons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            const category = btn.getAttribute("data-filter");
            courseCards.forEach((card) => {
                if (category === "all" || card.getAttribute("data-category") === category) {
                    card.classList.remove("hide-card");
                } else {
                    card.classList.add("hide-card");
                }
            });
        });
    });

    const lessonsData = [
        {
            badge: "LESSON 01",
            title: "Architectural Foundations & Event Loops",
            desc: "Examine execution contexts, memory lifecycle management, and predictable asynchronous task handling.",
            duration: "28:45 mins",
            img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=80",
            completed: true
        },
        {
            badge: "LESSON 02",
            title: "State Synchronization & Reactive Stores",
            desc: "Build deterministic state stores, clean event subscriptions, and responsive UI updates.",
            duration: "34:10 mins",
            img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80",
            completed: false
        },
        {
            badge: "LESSON 03",
            title: "Database Indexing & Query Optimization",
            desc: "Inspect query plans, composite indexes, and low-latency data retrieval patterns.",
            duration: "41:20 mins",
            img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80",
            completed: false
        },
        {
            badge: "LESSON 04",
            title: "End-to-End Security & Token Rotation",
            desc: "Configure session signing, token rotation flows, and controlled access boundaries.",
            duration: "36:05 mins",
            img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1000&q=80",
            completed: false
        }
    ];

    let activeLessonIndex = 0;
    const lessonRows = document.querySelectorAll("[data-lesson]");
    const lessonBadge = document.getElementById("lessonBadge");
    const lessonTitle = document.getElementById("lessonTitle");
    const lessonDesc = document.getElementById("lessonDesc");
    const lessonDuration = document.getElementById("lessonDuration");
    const lessonPreviewImg = document.getElementById("lessonPreviewImg");
    const completeLessonBtn = document.getElementById("completeLessonBtn");

    function selectLesson(index) {
        const data = lessonsData[index];
        if (!data) {
            return;
        }
        activeLessonIndex = index;
        if (lessonBadge) {
            lessonBadge.textContent = data.badge;
        }
        if (lessonTitle) {
            lessonTitle.textContent = data.title;
        }
        if (lessonDesc) {
            lessonDesc.textContent = data.desc;
        }
        if (lessonDuration) {
            lessonDuration.innerHTML = `<i class="fa-regular fa-clock"></i> ${data.duration}`;
        }
        if (lessonPreviewImg) {
            lessonPreviewImg.src = data.img;
        }

        lessonRows.forEach((row, idx) => {
            row.classList.toggle("active", idx === index);
            const icon = row.querySelector("i");
            if (icon) {
                if (lessonsData[idx].completed) {
                    icon.className = "fa-solid fa-circle-check box161";
                } else {
                    icon.className = "fa-regular fa-circle box167";
                }
            }
        });
    }

    lessonRows.forEach((row) => {
        row.addEventListener("click", () => {
            const idx = parseInt(row.getAttribute("data-lesson"), 10);
            selectLesson(idx);
        });
    });

    if (completeLessonBtn) {
        completeLessonBtn.addEventListener("click", () => {
            runButtonLoading(completeLessonBtn, "Completed", () => {
                lessonsData[activeLessonIndex].completed = true;
                selectLesson(activeLessonIndex);
            });
        });
    }

    const simulateProgressBtn = document.getElementById("simulateProgressBtn");
    const downloadCertBtn = document.getElementById("downloadCertBtn");
    const overallPercentText = document.getElementById("overallPercentText");
    const progVal1 = document.getElementById("progVal1");
    const progBar1 = document.getElementById("progBar1");
    const progVal2 = document.getElementById("progVal2");
    const progBar2 = document.getElementById("progBar2");
    const progVal3 = document.getElementById("progVal3");
    const progBar3 = document.getElementById("progBar3");
    const studyHoursText = document.getElementById("studyHoursText");
    const labsPassedText = document.getElementById("labsPassedText");

    let p1 = 88;
    let p2 = 66;
    let p3 = 62;
    let hours = 21.5;
    let labs = 28;

    if (simulateProgressBtn) {
        simulateProgressBtn.addEventListener("click", () => {
            runButtonLoading(simulateProgressBtn, "Updated", () => {
                p1 = Math.min(100, p1 + 4);
                p2 = Math.min(100, p2 + 5);
                p3 = Math.min(100, p3 + 6);
                hours = +(hours + 1.5).toFixed(1);
                labs = Math.min(30, labs + 1);

                const avg = Math.round((p1 + p2 + p3) / 3);
                if (overallPercentText) {
                    overallPercentText.textContent = `${avg}%`;
                }
                if (progVal1) {
                    progVal1.textContent = `${p1}%`;
                }
                if (progBar1) {
                    progBar1.style.width = `${p1}%`;
                }
                if (progVal2) {
                    progVal2.textContent = `${p2}%`;
                }
                if (progBar2) {
                    progBar2.style.width = `${p2}%`;
                }
                if (progVal3) {
                    progVal3.textContent = `${p3}%`;
                }
                if (progBar3) {
                    progBar3.style.width = `${p3}%`;
                }
                if (studyHoursText) {
                    studyHoursText.textContent = `${hours} Hours`;
                }
                if (labsPassedText) {
                    labsPassedText.textContent = `${labs} / 30 Labs`;
                }
            });
        });
    }

    if (downloadCertBtn) {
        downloadCertBtn.addEventListener("click", () => {
            runButtonLoading(downloadCertBtn, "Exported");
        });
    }

    const cabinetSyncBtn = document.getElementById("cabinetSyncBtn");
    const cabinetFocusBtn = document.getElementById("cabinetFocusBtn");
    const studentRoleText = document.getElementById("studentRoleText");
    const studentNameText = document.getElementById("studentNameText");

    let cohortIndex = 0;
    const cohorts = [
        { name: "Azizbek Karimov", role: "Full-Stack Track • ID #CRS-2026-804" },
        { name: "Azizbek Karimov", role: "UI & Motion Cohort • ID #CRS-2026-804" }
    ];

    if (cabinetSyncBtn) {
        cabinetSyncBtn.addEventListener("click", () => {
            runButtonLoading(cabinetSyncBtn, "Refreshed");
        });
    }

    if (cabinetFocusBtn) {
        cabinetFocusBtn.addEventListener("click", () => {
            runButtonLoading(cabinetFocusBtn, "Switched", () => {
                cohortIndex = (cohortIndex + 1) % cohorts.length;
                if (studentNameText) {
                    studentNameText.textContent = cohorts[cohortIndex].name;
                }
                if (studentRoleText) {
                    studentRoleText.textContent = cohorts[cohortIndex].role;
                }
            });
        });
    }

    const certificatesData = [
        {
            serial: "CRT-FS-9041",
            date: "Issued October 2026",
            recipient: "Azizbek Karimov",
            program: "has successfully completed all core modules, code labs, and architectural evaluations in Full-Stack Systems Architecture.",
            score: "96 / 100",
            mentor: "Marcus Vance"
        },
        {
            serial: "CRT-UI-7728",
            date: "Issued November 2026",
            recipient: "Azizbek Karimov",
            program: "has successfully completed all core modules, code labs, and architectural evaluations in UI Architecture & Design Systems.",
            score: "94 / 100",
            mentor: "Elena Rostova"
        },
        {
            serial: "CRT-DB-6159",
            date: "Issued December 2026",
            recipient: "Azizbek Karimov",
            program: "has successfully completed all core modules, code labs, and architectural evaluations in Relational Data & Query Tuning.",
            score: "92 / 100",
            mentor: "David K. Mercer"
        }
    ];

    const certCards = document.querySelectorAll("[data-cert]");
    const certSerialText = document.getElementById("certSerialText");
    const certDateText = document.getElementById("certDateText");
    const certRecipientText = document.getElementById("certRecipientText");
    const certProgramText = document.getElementById("certProgramText");
    const certScoreText = document.getElementById("certScoreText");
    const certMentorText = document.getElementById("certMentorText");
    const verifyCertBtn = document.getElementById("verifyCertBtn");

    function selectCertificate(index) {
        const item = certificatesData[index];
        if (!item) {
            return;
        }
        if (certSerialText) {
            certSerialText.textContent = item.serial;
        }
        if (certDateText) {
            certDateText.textContent = item.date;
        }
        if (certRecipientText) {
            certRecipientText.textContent = item.recipient;
        }
        if (certProgramText) {
            certProgramText.textContent = item.program;
        }
        if (certScoreText) {
            certScoreText.textContent = item.score;
        }
        if (certMentorText) {
            certMentorText.textContent = item.mentor;
        }

        certCards.forEach((card, idx) => {
            card.classList.toggle("active", idx === index);
        });
    }

    document.querySelectorAll("[data-view-cert]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const idx = parseInt(btn.getAttribute("data-view-cert"), 10);
            runButtonLoading(btn, "Loaded", () => {
                selectCertificate(idx);
            });
        });
    });

    if (verifyCertBtn) {
        verifyCertBtn.addEventListener("click", () => {
            runButtonLoading(verifyCertBtn, "Verified");
        });
    }

    const commentForm = document.getElementById("commentForm");
    const commentAuthorInput = document.getElementById("commentAuthorInput");
    const commentCourseSelect = document.getElementById("commentCourseSelect");
    const commentTextInput = document.getElementById("commentTextInput");
    const commentSubmitBtn = document.getElementById("commentSubmitBtn");
    const commentsList = document.getElementById("commentsList");
    const commentsCountBadge = document.getElementById("commentsCountBadge");
    const commentFilterButtons = document.querySelectorAll("[data-comment-filter]");

    let activeCommentFilter = "all";
    let reviewCount = 3;

    function applyCommentFilter() {
        if (!commentsList) {
            return;
        }
        const items = commentsList.querySelectorAll("article");
        let visibleCount = 0;
        items.forEach((item) => {
            const courseName = item.getAttribute("data-comment-course");
            if (activeCommentFilter === "all" || courseName === activeCommentFilter) {
                item.classList.remove("hide-comment");
                visibleCount += 1;
            } else {
                item.classList.add("hide-comment");
            }
        });
        if (commentsCountBadge) {
            commentsCountBadge.textContent = activeCommentFilter === "all"
                ? `${reviewCount} Reviews`
                : `${visibleCount} ${visibleCount === 1 ? "Review" : "Reviews"}`;
        }
    }

    commentFilterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            commentFilterButtons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            activeCommentFilter = btn.getAttribute("data-comment-filter");
            applyCommentFilter();
        });
    });

    if (commentForm && commentAuthorInput && commentCourseSelect && commentTextInput && commentSubmitBtn && commentsList) {
        commentForm.addEventListener("submit", (event) => {
            event.preventDefault();
            const authorVal = commentAuthorInput.value.trim();
            const textVal = commentTextInput.value.trim();
            const courseVal = commentCourseSelect.value;

            if (!authorVal || !textVal) {
                return;
            }

            runButtonLoading(commentSubmitBtn, "Posted", () => {
                const article = document.createElement("article");
                article.className = "box455";
                article.setAttribute("data-comment-course", courseVal);

                const topRow = document.createElement("div");
                topRow.className = "box456";

                const nameSpan = document.createElement("span");
                nameSpan.className = "box457";
                nameSpan.textContent = authorVal;

                const courseSpan = document.createElement("span");
                courseSpan.className = "box458";
                courseSpan.textContent = courseVal;

                topRow.appendChild(nameSpan);
                topRow.appendChild(courseSpan);

                const bodyP = document.createElement("p");
                bodyP.className = "box459";
                bodyP.textContent = textVal;

                const statusSpan = document.createElement("span");
                statusSpan.className = "box460";
                statusSpan.textContent = "Just now";

                article.appendChild(topRow);
                article.appendChild(bodyP);
                article.appendChild(statusSpan);

                commentsList.prepend(article);

                reviewCount += 1;
                applyCommentFilter();

                commentAuthorInput.value = "";
                commentTextInput.value = "";
            });
        });
    }

    const footerSubscribeBtn = document.getElementById("footerSubscribeBtn");
    const footerEmailInput = document.getElementById("footerEmailInput");
    if (footerSubscribeBtn && footerEmailInput) {
        footerSubscribeBtn.addEventListener("click", () => {
            runButtonLoading(footerSubscribeBtn, "Joined", () => {
                footerEmailInput.value = "";
            });
        });
    }
});