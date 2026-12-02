if (typeof tailwind !== "undefined") {
    tailwind.config = {
        theme: {
            extend: {
                fontFamily: {
                    arcane: ['"Cinzel Decorative"', 'serif'],
                    serif: ['"Cormorant Garamond"', 'serif'],
                    script: ['"Dancing Script"', 'cursive'],
                    sans: ['"Plus Jakarta Sans"', 'sans-serif'],
                },
                colors: {
                    obsidian: {
                        950: '#07040a',
                        900: '#0d0714',
                        800: '#160c24',
                        700: '#231338',
                    },
                    gold: {
                        100: '#fbf3d5',
                        200: '#f5e3a3',
                        300: '#ebd074',
                        400: '#dfb847',
                        500: '#c99e2c',
                        600: '#a37b1c',
                    },
                    lily: {
                        100: '#fceef4',
                        200: '#f7d6e4',
                        300: '#efaec9',
                        400: '#e27ca6',
                        500: '#cf4f84',
                        600: '#ab3365',
                        900: '#3c0f24',
                    }
                }
            }
        }
    };
}
