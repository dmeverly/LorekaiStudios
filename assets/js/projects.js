// Puts each game from projects/project_library.json on the page: a link in the menu, a building on the
// street, and its own section. What each of those looks like is in the <template>s in index.html.

const LIBRARY = "projects/project_library.json";

// A fresh copy of a <template>'s contents
const copy = id => document.getElementById(id).content.firstElementChild.cloneNode(true);

function setPicture(img, { src, width, height, alt = "" }) {
    img.width = width;
    img.height = height;
    img.alt = alt;
    img.src = src;
}

function menuLink(project) {
    const link = copy("menu-link");
    link.href = `#${project.id}`;
    link.textContent = project.name;
    return link;
}

function building(project) {
    const link = copy("building");
    link.href = `#${project.id}`;
    link.querySelector("span").textContent = project.name;
    const img = link.querySelector("img");
    setPicture(img, project.building);
    img.style.setProperty("--w", project.building.width);
    return link;
}

function gameSection(project) {
    const section = copy("game");
    section.id = project.id;
    section.classList.add(project.theme);
    section.querySelector("h2").textContent = project.name;
    section.querySelector(".status").textContent = project.status;
    section.querySelector(".description").textContent = project.description;

    section.querySelector(".features").append(...project.features.map(words => {
        const item = document.createElement("li");
        item.textContent = words;
        return item;
    }));

    const characters = section.querySelector(".characters");
    if (project.characters) {
        characters.append(...project.characters.map(character => {
            const img = new Image();
            setPicture(img, { ...character, alt: character.name });
            return img;
        }));
    } else {
        characters.remove();
    }

    const picture = section.querySelector(".picture");
    picture.className = project.picture.class;
    setPicture(picture, project.picture);
    if (project.picture.side === "left") picture.parentElement.prepend(picture);
    return section;
}

async function showProjects() {
    const games = document.getElementById("games");
    try {
        // no-cache: always ask the server whether the file has changed, so edits show up right away
        const response = await fetch(LIBRARY, { cache: "no-cache" });
        if (!response.ok) throw new Error(`${LIBRARY}: ${response.status}`);
        const { projects } = await response.json();

        // Build everything first, so a mistake in the file can't leave the page half filled
        const links = projects.map(menuLink);
        // A lamp post stands between each building and the next
        const street = projects.flatMap((project, i) => i === 0 ? [building(project)] : [copy("lamp"), building(project)]);
        const sections = projects.map(gameSection);

        // "Up next" is already on the page, and stays last
        document.querySelector(".nav-links").prepend(...links);
        document.querySelector(".street").prepend(...street);
        games.replaceChildren(...sections);

        // A link straight to a game (like /#rave-alert) was followed before that game was on the page
        if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
    } catch (error) {
        console.error("The games couldn't be shown. Check project_library.json for a missing comma or quote, and open the site through a local server (see README.md).", error);
        games.replaceChildren(copy("games-missing"));
    }
}

showProjects();
