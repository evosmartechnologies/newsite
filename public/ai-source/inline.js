
    var scriptLoaded = false;
    async function loadThirdParty() {
        if (!scriptLoaded) {
            (function (w, d, s, l, i) {
                w[l] = w[l] || [];
                w[l].push({
                    'gtm.start': new Date().getTime(),
                    event: 'gtm.js'
                });
                var f = d.getElementsByTagName(s)[0],
                    j = d.createElement(s),
                    dl = l != 'dataLayer' ? '&l=' + l : '';
                j.async = false; // Ensure async is not set
                j.defer = true; // Add the defer attribute
                j.src =
                    '../www.googletagmanager.com/gtm5445.html?id=' + i + dl;
                f.parentNode.insertBefore(j, f);
            })(window, document, 'script', 'dataLayer', 'GTM-NZ5WRFG');

            console.log('loadThirdParty executed');

            scriptLoaded = true;
        }
    }
    let userInteraction;

    window.onload = function () {
        userInteraction = new Promise((resolve) => {
            document.addEventListener('mousedown', resolve, {
                once: true
            });
            document.addEventListener('mousemove', resolve, {
                once: true
            });
            document.addEventListener('touchstart', resolve, {
                once: true
            });
            document.addEventListener('scroll', resolve, {
                once: true
            });
            document.addEventListener('keydown', resolve, {
                once: true
            });
        });

        var DelayInMilliseconds = 10000; // 3 seconds

        async function waitForUserInteraction() {
            // Set a timeout to guarantee execution after 3 seconds
            let timeout = new Promise((resolve) => {
                setTimeout(resolve, DelayInMilliseconds);
            });

            // Wait for either user interaction or the timeout, whichever comes first
            await Promise.race([userInteraction, timeout]);

            // Run the `loadThirdParty` function
            if (typeof loadThirdParty !== 'undefined') {
                loadThirdParty();
            }
        }

        waitForUserInteraction();
    };


    setTimeout(function () {
        (function (c, l, a, r, i, t, y) {
            c[a] = c[a] || function () {
                (c[a].q = c[a].q || []).push(arguments)
            };
            t = l.createElement(r);
            t.async = 1;
            t.src = "https://www.clarity.ms/tag/" + i;
            y = l.getElementsByTagName(r)[0];
            y.parentNode.insertBefore(t, y);
        })(window, document, "clarity", "script", "npsb5wlyvz");
    }, 5000); // 5000ms = 5 seconds


        // Function to toggle menu active class on navicon and body
        function toggleMenu() {
            const navicon = document.querySelector('.navicon');
            const body = document.body;
            const tekrevolMenu = document.querySelector('.tekrevol_menu');

            navicon.classList.toggle('active');
            body.classList.toggle('active');
            tekrevolMenu.classList.toggle('active');
        }

        // Function to toggle mega menu
        function toggleMegaMenu(event) {
            event.stopPropagation(); // Prevent event from bubbling up to body
            const megaItem = event.currentTarget;
            const megaMenu = megaItem.querySelector('.mega_menu');

            // Toggle active class on mega and its mega_menu child
            megaItem.classList.toggle('active');
            megaMenu.classList.toggle('active');
        }

        // Function to handle back button
        function handleBackButton(event) {
            event.stopPropagation(); // Prevent event bubbling

            const megaMenu = event.currentTarget.closest('.mega_menu');
            const megaItem = megaMenu.closest('.mega');

            // Check if both elements exist, then remove the active class
            if (megaMenu && megaItem) {
                megaMenu.classList.remove('active');
                megaItem.classList.remove('active');
            }
        }

        // Attach click event to the mega menu item
        document.querySelectorAll('.mega').forEach(function(mega) {
            mega.addEventListener('click', toggleMegaMenu);
        });

        // Attach click event to the back button
        document.querySelectorAll('.back_button').forEach(function(backButton) {
            backButton.addEventListener('click', handleBackButton);
        });
        
 
  // // Function to handle footer form submission
  // document.getElementById('FooterHubspotForm').addEventListener('submit', function(event) {
  //   event.preventDefault();
  
  //   const form = this;
  //   const loaderImg = document.getElementById('footer_loaderImg');
  //   const successMessage = document.getElementById('footer_successMessage');
  //   loaderImg.style.display = 'block';
  
  //   // Collect form data and convert it to a JSON object
  //   const formData = {
  //     name: form.footer_name.value,
  //     email: form.footer_email.value,
  //     phone: form.footer_phone.value,
  //     description: form.footer_description.value,
  //     form_path: window.location.href.split('?')[0],
  //     form_loc: window.location.pathname
  //   };
  
  //   // Log form data in the console for debugging
  //   console.log('Form Data:', formData);
  
  //   // URL where the form is submitted
  //   const submitUrl = 'https://tekrevol-form.tekstagearea.com/contact-form.php';
  
  //   // Submit form using axios.post() with JSON content type
  //   axios.post(submitUrl, formData, {
  //     headers: {
  //       'Content-Type': 'application/json'
  //     }
  //   })
  //     .then(function(response) {
  //       loaderImg.style.display = 'none';
  //       successMessage.style.display = 'block';
  //       setTimeout(() => {
  //         successMessage.style.display = 'none';
  //       }, 2000);
  //       form.reset();
  //     })
  //     .catch(function(error) {
  //       loaderImg.style.display = 'none';
  //       console.error('There was an error submitting the form!', error);
  //     });
  // });


    document.addEventListener('DOMContentLoaded', function () {
        // Scroll event listener to check header class and toggle logo
        document.addEventListener('scroll', function () {
            // Get the header with class 'white'
            const header = document.querySelector('header.white');

            // Check if the header exists
            if (header) {
                // Get the logo inside the header
                const logo = header.querySelector('img');

                // Detect scroll position
                const scrollPosition = window.scrollY;

                // Check if scroll position is greater than 0 (or any custom threshold)
                if (scrollPosition > 0) {
                    // Add 'active' class to the header
                    header.classList.add('active');

                    // Change logo to 'logo-black.svg'
                    if (logo && logo.src.includes('logo.svg')) {
                        logo.src = logo.src.replace('logo.svg', 'logo-black.svg');
                    }
                } else {
                    // Remove 'active' class when scrolled back to top
                    header.classList.remove('active');

                    // Revert logo back to 'logo.svg'
                    if (logo && logo.src.includes('logo-black.svg')) {
                        logo.src = logo.src.replace('logo-black.svg', 'logo.svg');
                    }
                }
            }
        });
    });
