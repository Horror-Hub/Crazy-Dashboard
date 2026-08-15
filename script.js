const defaults = {
    name: "Crazy",
    status: "Online",
    prefix: "crazy",
    description: "Your chaotic Discord AI bot.",
    main: "#ff2020",
    secondary: "#ff4d4d",
    background: "#070707"
};

const $ = id => document.getElementById(id);

const elements = {
    botName: $("botNameInput"),
    status: $("statusInput"),
    prefix: $("prefixInput"),
    description: $("descriptionInput"),

    main: $("mainColor"),
    secondary: $("secondaryColor"),
    background: $("backgroundColor"),

    mainText: $("mainColorText"),
    secondaryText: $("secondaryColorText"),
    backgroundText: $("backgroundColorText"),

    previewName: $("previewName"),
    previewDescription: $("previewDescription"),

    botNameCard: $("botNameCard"),
    statusCard: $("statusCard"),
    aboutName: $("aboutName"),
    aboutDescription: $("aboutDescription"),

    botSettingsName: $("botSettingsName"),
    botSettingsStatus: $("botSettingsStatus"),

    save: $("saveButton"),
    reset: $("resetButton"),
    toast: $("toast")
};


function applySettings(settings) {

    document.documentElement.style.setProperty(
        "--main",
        settings.main
    );

    document.documentElement.style.setProperty(
        "--secondary",
        settings.secondary
    );

    document.documentElement.style.setProperty(
        "--background",
        settings.background
    );


    elements.botName.value = settings.name;
    elements.status.value = settings.status;
    elements.prefix.value = settings.prefix;
    elements.description.value = settings.description;

    elements.main.value = settings.main;
    elements.secondary.value = settings.secondary;
    elements.background.value = settings.background;


    elements.mainText.textContent =
        settings.main;

    elements.secondaryText.textContent =
        settings.secondary;

    elements.backgroundText.textContent =
        settings.background;


    elements.previewName.textContent =
        settings.name + " Bot Dashboard";

    elements.previewDescription.textContent =
        settings.description;


    elements.botNameCard.textContent =
        settings.name;

    elements.statusCard.textContent =
        settings.status;

    elements.aboutName.textContent =
        settings.name;

    elements.aboutDescription.textContent =
        settings.description;

    elements.botSettingsName.textContent =
        settings.name;

    elements.botSettingsStatus.textContent =
        settings.status;
}


function getSettings() {

    return {
        name:
            elements.botName.value.trim() ||
            defaults.name,

        status:
            elements.status.value.trim() ||
            defaults.status,

        prefix:
            elements.prefix.value.trim() ||
            defaults.prefix,

        description:
            elements.description.value.trim() ||
            defaults.description,

        main:
            elements.main.value,

        secondary:
            elements.secondary.value,

        background:
            elements.background.value
    };
}


function saveSettings() {

    const settings =
        getSettings();

    localStorage.setItem(
        "crazyDashboardSettings",
        JSON.stringify(settings)
    );

    applySettings(settings);

    showToast("Changes saved! 🤪");
}


function loadSettings() {

    try {

        const saved =
            localStorage.getItem(
                "crazyDashboardSettings"
            );

        if (!saved) {

            applySettings(defaults);

            return;
        }

        const settings =
            JSON.parse(saved);

        applySettings({
            ...defaults,
            ...settings
        });

    } catch (error) {

        console.error(
            "Could not load settings:",
            error
        );

        applySettings(defaults);
    }
}


function resetSettings() {

    localStorage.removeItem(
        "crazyDashboardSettings"
    );

    applySettings(defaults);

    showToast("Reset to default!");
}


function showToast(text) {

    elements.toast.textContent =
        text;

    elements.toast.classList.add(
        "show"
    );

    setTimeout(() => {

        elements.toast.classList.remove(
            "show"
        );

    }, 2500);
}


function updatePreview() {

    const settings =
        getSettings();

    applySettings(settings);
}


[
    elements.botName,
    elements.status,
    elements.prefix,
    elements.description,
    elements.main,
    elements.secondary,
    elements.background
].forEach(element => {

    element.addEventListener(
        "input",
        updatePreview
    );

});


elements.main.addEventListener(
    "input",
    () => {
        elements.mainText.textContent =
            elements.main.value;
    }
);


elements.secondary.addEventListener(
    "input",
    () => {
        elements.secondaryText.textContent =
            elements.secondary.value;
    }
);


elements.background.addEventListener(
    "input",
    () => {
        elements.backgroundText.textContent =
            elements.background.value;
    }
);


elements.save.addEventListener(
    "click",
    saveSettings
);


elements.reset.addEventListener(
    "click",
    resetSettings
);


function updateUptime() {

    const start =
        Number(
            localStorage.getItem(
                "crazyDashboardStart"
            )
        ) || Date.now();

    localStorage.setItem(
        "crazyDashboardStart",
        start
    );

    const seconds =
        Math.floor(
            (Date.now() - start) / 1000
        );

    let text;

    if (seconds < 60) {

        text =
            `${seconds}s`;

    } else if (seconds < 3600) {

        text =
            `${Math.floor(seconds / 60)}m`;

    } else {

        text =
            `${Math.floor(seconds / 3600)}h`;

    }

    $("uptime").textContent =
        text;
}


document.querySelectorAll(
    ".nav-link"
).forEach(link => {

    link.addEventListener(
        "click",
        () => {

            document
                .querySelectorAll(".nav-link")
                .forEach(item =>
                    item.classList.remove(
                        "active"
                    )
                );

            link.classList.add(
                "active"
            );

        }
    );

});


loadSettings();

updateUptime();

setInterval(
    updateUptime,
    1000
);