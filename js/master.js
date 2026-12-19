// Start Settings Box
let settings_box = document.querySelector(".settings-box")
let settings_icon = document.querySelector(".settings-icon")
// Toggle Spin Class on Icon
document.querySelector(".toggle-settings").onclick = function() {
    // Toggle Class Fa-spin For Rotation On Self
    settings_icon.classList.toggle("fa-spin")
    // Toggle Class Active on Settings Box
    document.querySelector(".settings-box").classList.toggle("active")
}


// Start Colors Options
const colors_li = document.querySelectorAll(".colors-list li")
const color_heading = "#5380EA";
colors_li.forEach(li => {
    // Click On All Colors
    li.addEventListener("click", (e) => {
        // Set Color On Root 
        document.documentElement.style.setProperty("--main-color", e.target.dataset.color)
        // Set Color On LoclalStorage
        localStorage.setItem("color_option", e.target.dataset.color)
        handle_active_state(e)
    })
})
// Reset Color Option Button 
const default_btn = document.querySelector(".default-btn.colors")
default_btn.onclick = function() {
    localStorage.removeItem("color_option")
    document.documentElement.style.setProperty("--main-color", color_heading)
    document.querySelectorAll(".colors-list li").forEach(element => {
        element.classList.remove("active")
        if (element.dataset.color === color_heading) {
            element.classList.add("active")
        }
    })
}


// End Colors Options

// Start Web Icons Options
let web_icons = document.querySelectorAll(".web-icons img")
let main_icon = document.querySelector(".landing-page .header-area .logo a img")
let icon_link = document.querySelector(".icon-link")
web_icons.forEach(icon => {
    icon.addEventListener("click", (e) => {
        main_icon.src = `../imgs/${e.target.dataset.icon}`
        icon_link.href = `../imgs/${e.target.dataset.icon}`
        // LocalStorage 
        localStorage.setItem("web_icon_option", e.target.dataset.icon)
        handle_active_state(e)
    })
})

// Reset Image Icon Option Button)
const def_icons_web = document.querySelector(".default-btn.icons")
def_icons_web.onclick = function() {
    localStorage.removeItem("web_icon_option")
    // Load The Window
    window.location.reload()
    // Remove All Active State From Childreen
    web_icons.forEach(image => {
        image.classList.remove("active")
        if (image.dataset.icon === "header-icon-1.webp") {
            image.classList.add("active")
        }
    })
}

// Start Web Theme
let theme_btn = document.querySelectorAll(".appearance-modes label");
function update_theme(theme) {
    // Update Web Theme
    if (theme === "dark") {
        document.body.classList.add("dark");
    } else {
        document.body.classList.remove("dark");
    }
    // Update Active & Checked State
    theme_btn.forEach(label => {
        const is_active = label.dataset.theme === theme;
        label.classList.toggle("active", is_active);
        label.querySelector("input").checked = is_active;
    })

    // Save Theme
    localStorage.setItem("theme_status", theme)
}

theme_btn.forEach(label => {
    label.addEventListener("click", () => {
        update_theme(label.dataset.theme)
    })
})

// End Web Theme

// End Settings Box

// Start Landing Page Section
// Toggle Menu
let toggle_menu = document.querySelector(".toggle-menu")
let the_links = document.querySelector(".links")
toggle_menu.onclick = function(e) {
    // Stop Propagation
    e.stopPropagation()
    the_links.classList.toggle("open")
}
document.addEventListener("click", (e) => {
    if (the_links.classList.contains("open")) {
        if (e.target !== the_links && e.target !== toggle_menu) {
            the_links.classList.remove("open")
        }
    }
})
the_links.onclick = function(e) {
    e.stopPropagation()
}

// Scroling To Sections
let all_links = document.querySelectorAll("a")
function scroll_to_section(element) {
    element.forEach(ele => {
        ele.addEventListener('click', (e) => {
            e.preventDefault()
            document.querySelector(e.target.dataset.section).scrollIntoView({
                behavior: "smooth"
            })
        })
    })
}
scroll_to_section(all_links);

// End Landing Page Section

// Start About Us Section
let show_btn = document.querySelector(".show-more")
show_btn.onclick = function() {
    document.querySelector(".about-us .bottom-content .left p span").classList.add("active")
    show_btn.style.opacity = "0"
    show_btn.style.transition = "0.3s"
    show_btn.style.pointerEvents = "none"
    let show_less = document.createElement("button")
    show_less.className = "show-less"
    show_less.innerHTML = "Show Less"
    document.querySelector(".about-us .bottom-content .left").appendChild(show_less)
    show_less.onclick = function() {
        document.querySelector(".about-us .bottom-content .left p span").classList.remove("active")
        show_less.style.display = "none"
        show_btn.style.opacity = "1"
        show_btn.style.pointerEvents = "visible"
    }
}
// End About Us Section

// Start Our Services Section
const service_box = document.querySelectorAll(".our-services .right .box")
service_box.forEach(element => {
    element.onclick = () => {
        element.addEventListener("click", (e) => {
            handle_active_state(e)
        })
    }
})
document.onclick = (e) => {
    service_box.forEach(element => {
        if (e.target !== element) {
            // Check if Service Box is Active
            if (element.classList.contains("active")) {
                element.classList.remove("active")
            }
        }
    })
}
// End Our Services Section

// Start Our Porfolio Section
const filtter_button = document.querySelectorAll(".portfolio .content h3")
filtter_button.forEach(element => {
    element.onclick = function(e) {
        handle_active_state(e)
    }
})
var our_gallery = document.querySelectorAll(".portfolio .images-box img")
our_gallery.forEach(img => {
    img.addEventListener("click", (e) => {
        // Create Overlay Element
        let overlay = document.createElement("div")
        // Add Class To Overlay
        overlay.className = "popup-overlay"
        // Append Overlay To The Body
        document.body.appendChild(overlay)
        // Create The Popup Box
        let popup_box = document.createElement("div")
        // Add Class To The Popup Box
        popup_box.className = "popup-box"
        // Create Header 
        let header = document.createElement("h2")
        // Create Text For Header
        let header_text = document.createTextNode("Our Portfolio")
        // Append The Text To The Header
        header.appendChild(header_text)
        // Append The Header To The Body
        popup_box.appendChild(header)
        if (img.alt !== null) {
            // Create Heading
            let img_heading = document.createElement("h3")
            // Create Text For Heading
            let img_text = document.createTextNode(img.alt)
            // Append The Text To The Heading
            img_heading.appendChild(img_text)
            // Append The Heading To The Popup Box
            popup_box.appendChild(img_heading)
        }
        // Create The Image
        let image_box = document.createElement("div")
        image_box.className = "image-box"
        let popup_image = document.createElement("img")
        // Set Image Source
        popup_image.src = img.src
        // Add Image To the box
        image_box.appendChild(popup_image)
        // Add The Image To The Popup Box
        popup_box.appendChild(image_box)
        // Append Popup Box To The Body
        document.body.appendChild(popup_box)
        // Create a Heart Icon
        let heart_icon = document.createElement("i")
        heart_icon.className = "fa-regular fa-heart"
        popup_box.appendChild(heart_icon)
        // If The User Clicked on The Heart Icon
        heart_icon.onclick = () => {
            heart_icon.classList.toggle("active")
            if (heart_icon.classList.contains("active")) {
                heart_icon.classList.remove("fa-regular")
                heart_icon.classList.add("fa-solid")
            } else {
                heart_icon.className = "fa-regular fa-heart"
            }
        }
        // Create The Close Button
        let close_btn = document.createElement("button")
        close_btn.className = "close-btn"
        let close_btn_txt = document.createTextNode("✕")
        // Add Text To the Button
        close_btn.appendChild(close_btn_txt)
        // Add Close Button To The Popup Box
        popup_box.appendChild(close_btn)
        // When The User Close The Popup Box
        document.onclick = function(e) {
            if (e.target === close_btn) {
                // Remove The Current Element From The Screen
                e.target.parentNode.remove()
                // Remove The Overlay
                document.querySelector(".popup-overlay").remove()
            }
        }
        document.addEventListener("click", (e) => {
            if (e.target.className === "popup-overlay") {
                document.querySelector(".popup-box").remove()
                document.querySelector(".popup-overlay").remove()
            }
        })
    })
})

// Select all filterable Buttons
const filter_buttons = document.querySelectorAll(".filter-button")
// Select All Filterable Images
const filterable_images = document.querySelectorAll(".filterable-img")

filter_buttons.forEach(button => {
    button.addEventListener("click", (e) => {
        filterable_images.forEach(image => {
            // Add Hide Class To Hide The Card initially
            image.classList.add("hide")
            // Check if The image matches the slected filter or 'all' is selected
            if (image.dataset.name === e.target.dataset.name || e.target.dataset.name === "all") {
                image.classList.remove("hide")
            }
        })
    })
})
// End Our Porfolio Section

// Handle Class Active
function handle_active_state(event) {
    // Remove Class Active From All Childreen
    event.target.parentElement.querySelectorAll(".active").forEach(element => {
        element.classList.remove("active")
    })
    // Add Class Active On Self
    event.target.classList.add("active")
}
// Handle Class Active

// Start LocalStorage Box
// *** Start Color Option Box
let main_color = localStorage.getItem("color_option")
if (main_color !== null) {
    document.documentElement.style.setProperty("--main-color", main_color)

    // Remove Class Active From All Childreen
    document.querySelectorAll(".colors-list li").forEach(element => {
        element.classList.remove("active")

        // Add Active Class On Element With data-color === Local Storage Item
        if (element.dataset.color === main_color) {
            element.classList.add("active")
        }
    })
}
// *** End Color Option Box

// *** Start Web Icon Option Box
const main_web_icon = localStorage.getItem("web_icon_option")
if (main_web_icon !== null) {
    main_icon.src = `../imgs/${main_web_icon}`
    icon_link.href = `../imgs/${main_web_icon}`

    // Remove Class Active From All Childreen
    web_icons.forEach(icon => {
        icon.classList.remove("active")

        // Add Active Class On Image Icon With data-icon === Local Storage Item
        if (icon.dataset.icon === main_web_icon) {
            icon.classList.add("active")
        }
    })
}
// *** End Web Icon Option Box

// Start Theme Status Option
const saved_theme = localStorage.getItem("theme_status") || "light";
update_theme(saved_theme)
// End Theme Status Option

// End LocalStorage Box