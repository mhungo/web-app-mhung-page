/**
 * Seasonal Theme Switcher for MHung Apps
 * - Noel 2026: 01/12/2026 00:00:00 - 25/12/2026 23:59:59 (GMT+7)
 * - Tết Đinh Mùi 2027: 26/12/2026 00:00:00 - 12/02/2027 23:59:59 (GMT+7)
 * - Default: All other dates
 * Supports preview override via URL query or hash: ?theme=noel | ?theme=tet | ?theme=default
 */
(function () {
    // 1. Check override via query parameter or hash
    var urlParams = new URLSearchParams(window.location.search);
    var forcedTheme = urlParams.get('theme');
    var hashMatch = window.location.hash.match(/theme=(noel|tet|default)/i);
    if (!forcedTheme && hashMatch) {
        forcedTheme = hashMatch[1].toLowerCase();
    }

    var activeSeason = 'default';

    if (forcedTheme === 'noel' || forcedTheme === 'tet' || forcedTheme === 'default') {
        activeSeason = forcedTheme;
    } else {
        var now = Date.now();
        var NOEL_START = Date.parse('2026-11-25T00:00:00+07:00');
        var NOEL_END   = Date.parse('2026-12-26T00:00:00+07:00'); // End of Dec 25
        var TET_START  = NOEL_END;
        var TET_END    = Date.parse('2027-02-13T00:00:00+07:00'); // End of Feb 12

        if (now >= NOEL_START && now < NOEL_END) {
            activeSeason = 'noel';
        } else if (now >= TET_START && now < TET_END) {
            activeSeason = 'tet';
        } else {
            activeSeason = 'default';
        }
    }

    // 2. Attach season class to <html> immediately to prevent FOUC
    document.documentElement.classList.add('season-' + activeSeason);

    // 3. Inject corresponding seasonal stylesheet
    var isSubdir = window.location.pathname.includes('/qrcode/') || window.location.pathname.includes('/tingting/');
    var prefix = isSubdir ? '../' : './';

    if (activeSeason === 'noel' || activeSeason === 'tet') {
        var cssFile = activeSeason === 'noel' ? 'noel-2026.css' : 'tet-2027.css';
        var link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = prefix + cssFile;
        link.id = 'seasonal-stylesheet';
        document.head.appendChild(link);
    }

    // 4. Update texts and metadata on DOM ready
    function applySeasonalTexts() {
        var isQrcode = window.location.pathname.includes('/qrcode/');
        var isTingting = window.location.pathname.includes('/tingting/');
        var isDeleteAccount = isTingting && window.location.pathname.includes('delete-account');
        var isIndex = !isQrcode && !isTingting;

        // Title
        if (activeSeason === 'noel') {
            if (isIndex) {
                document.title = 'MHung Apps \uD83C\uDF84 Gi\u00E1ng Sinh An L\u00E0nh & N\u0103m M\u1edbi';
            } else if (isQrcode) {
                document.title = 'Ch\u00EDnh s\u00E1ch b\u1ea3o m\u1eadt - QR Code Scanner \uD83C\uDF84 Noel 2026';
            } else if (isDeleteAccount) {
                document.title = 'X\u00F3a t\u00E0i kho\u1EA3n & D\u1EEF li\u1EC7u - TingTing \uD83C\uDF84 Noel 2026';
            } else if (isTingting) {
                document.title = 'Ch\u00EDnh s\u00E1ch b\u1ea3o m\u1eadt - TingTing \uD83C\uDF84 Noel 2026';
            }
        } else if (activeSeason === 'tet') {
            if (isIndex) {
                document.title = 'MHung Apps \uD83E\uDDE7 Ch\u00FAc M\u1EEBng N\u0103m M\u1EDB\u0069 2027';
            } else if (isQrcode) {
                document.title = 'Ch\u00EDnh s\u00E1ch b\u1ea3o m\u1eadt - QR Code Scanner \uD83E\uDDE7 T\u1EBFt 2027';
            } else if (isDeleteAccount) {
                document.title = 'X\u00F3a t\u00E0i kho\u1EA3n & D\u1EEF li\u1EC7u - TingTing \uD83E\uDDE7 T\u1EBFt 2027';
            } else if (isTingting) {
                document.title = 'Ch\u00EDnh s\u00E1ch b\u1ea3o m\u1eadt - TingTing \uD83E\uDDE7 T\u1EBFt 2027';
            }
        } else {
            if (isIndex) {
                document.title = 'MHung Apps - Mobile Applications';
            } else if (isQrcode) {
                document.title = 'Ch\u00EDnh s\u00E1ch b\u1ea3o m\u1eadt - QR Code Scanner';
            } else if (isDeleteAccount) {
                document.title = 'X\u00F3a t\u00E0i kho\u1EA3n & D\u1EEF li\u1EC7u - TingTing (Account Deletion)';
            } else if (isTingting) {
                document.title = 'Ch\u00EDnh s\u00E1ch b\u1ea3o m\u1eadt - TingTing (Privacy Policy)';
            }
        }

        // Brand badge on index.html
        var badge = document.querySelector('.brand-badge');
        if (badge) {
            if (activeSeason === 'noel') {
                badge.textContent = '\uD83C\uDF84 M\u00F9a L\u1EC5 H\u1ED9i 2026';
            } else if (activeSeason === 'tet') {
                badge.textContent = '\uD83E\uDDE7 Xu\u00E2n \u0110inh M\u00F9i 2027';
            } else {
                badge.textContent = 'Developer Portfolio';
            }
        }

        // Subtitle on index.html
        var subtitle = document.querySelector('header .subtitle');
        if (subtitle) {
            if (activeSeason === 'noel') {
                subtitle.textContent = 'Gi\u00E1ng Sinh An L\u00E0nh! Kh\u00E1m ph\u00E1 c\u00E1c \u1EE9ng d\u1EE5ng di \u0111\u1ED9ng ti\u1EC7n \u00EDch, b\u1EA3o m\u1EADt v\u00E0 d\u1EC5 s\u1EED d\u1EE5ng tr\u00EAn n\u1EC1n t\u1EA3ng Android.';
            } else if (activeSeason === 'tet') {
                subtitle.textContent = 'Ch\u00FAc M\u1EEBng N\u0103m M\u1EDB\u0069! Kh\u00E1m ph\u00E1 c\u00E1c \u1EE9ng d\u1EE5ng di \u0111\u1ED9ng ti\u1EC7n \u00EDch, b\u1EA3o m\u1EADt v\u00E0 d\u1EC5 s\u1EED d\u1EE5ng tr\u00EAn n\u1EC1n t\u1EA3ng Android.';
            } else {
                subtitle.textContent = 'Kh\u00E1m ph\u00E1 c\u00E1c \u1EE9ng d\u1EE5ng di \u0111\u1ED9ng ti\u1EC7n \u00EDch, b\u1EA3o m\u1EADt v\u00E0 d\u1EC5 s\u1EED d\u1EE5ng tr\u00EAn n\u1EC1n t\u1EA3ng Android.';
            }
        }

        // Footer update
        var footerP = document.querySelector('footer p');
        if (footerP) {
            if (isIndex) {
                if (activeSeason === 'noel') {
                    footerP.innerHTML = '&copy; 2026 MHung \u00B7 \uD83C\uDF84 Gi\u00E1ng Sinh An L\u00E0nh & Ch\u00FAc M\u1EEBng N\u0103m M\u1EDB\u0069 2027 \uD83C\uDF85. T\u1EA5t c\u1EA3 quy\u1EC1n \u0111\u01B0\u1EE3c b\u1EA3o l\u01B0u.';
                } else if (activeSeason === 'tet') {
                    footerP.innerHTML = '&copy; 2027 MHung \u00B7 \uD83E\uDDE7 Ch\u00FAc M\u1EEBng N\u0103m M\u1EDB\u0069 \u0110inh M\u00F9i 2027 \uD83D\uDC10. T\u1EA5t c\u1EA3 quy\u1EC1n \u0111\u01B0\u1EE3c b\u1EA3o l\u01B0u.';
                } else {
                    footerP.innerHTML = '&copy; 2026 MHung. T\u1EA5t c\u1EA3 quy\u1EC1n \u0111\u01B0\u1EE3c b\u1EA3o l\u01B0u.';
                }
            } else if (isQrcode) {
                if (activeSeason === 'noel') {
                    footerP.innerHTML = '&copy; 2026 MHung \u00B7 \uD83C\uDF84 Noel 2026 & N\u0103m M\u1EDB\u0069. <a href="../index.html">Quay v\u1EC1 Trang ch\u1EE7 (Home)</a>';
                } else if (activeSeason === 'tet') {
                    footerP.innerHTML = '&copy; 2027 MHung \u00B7 \uD83E\uDDE7 T\u1EBFt \u0110inh M\u00F9i 2027. <a href="../index.html">Quay v\u1EC1 Trang ch\u1EE7 (Home)</a>';
                } else {
                    footerP.innerHTML = '&copy; 2026 MHung. <a href="../index.html">Quay v\u1EC1 Trang ch\u1EE7 (Home)</a>';
                }
            } else if (isDeleteAccount) {
                if (activeSeason === 'noel') {
                    footerP.innerHTML = '&copy; 2026 MHung \u00B7 \uD83C\uDF84 Noel 2026 & N\u0103m M\u1EDB\u0069. All rights reserved. <a href="./privacy.html">Ch\u00EDnh s\u00E1ch b\u1EA3o m\u1EADt (Privacy Policy)</a> | <a href="../index.html">Trang ch\u1EE7 (Home)</a>';
                } else if (activeSeason === 'tet') {
                    footerP.innerHTML = '&copy; 2027 MHung \u00B7 \uD83E\uDDE7 T\u1EBFt \u0110inh M\u00F9i 2027. All rights reserved. <a href="./privacy.html">Ch\u00EDnh s\u00E1ch b\u1EA3o m\u1EADt (Privacy Policy)</a> | <a href="../index.html">Trang ch\u1EE7 (Home)</a>';
                } else {
                    footerP.innerHTML = '&copy; 2026 MHung. All rights reserved. <a href="./privacy.html">Ch\u00EDnh s\u00E1ch b\u1EA3o m\u1EADt (Privacy Policy)</a> | <a href="../index.html">Trang ch\u1EE7 (Home)</a>';
                }
            } else if (isTingting) {
                if (activeSeason === 'noel') {
                    footerP.innerHTML = '&copy; 2026 MHung \u00B7 \uD83C\uDF84 Noel 2026 & N\u0103m M\u1EDB\u0069. All rights reserved. <a href="../index.html">Quay v\u1EC1 Trang ch\u1EE7 (Home)</a> | <a href="./delete-account.html">X\u00F3a t\u00E0i kho\u1EA3n (Delete Account)</a> | <a href="../qrcode/privacy.html">QR Code Scanner Policy</a>';
                } else if (activeSeason === 'tet') {
                    footerP.innerHTML = '&copy; 2027 MHung \u00B7 \uD83E\uDDE7 T\u1EBFt \u0110inh M\u00F9i 2027. All rights reserved. <a href="../index.html">Quay v\u1EC1 Trang ch\u1EE7 (Home)</a> | <a href="./delete-account.html">X\u00F3a t\u00E0i kho\u1EA3n (Delete Account)</a> | <a href="../qrcode/privacy.html">QR Code Scanner Policy</a>';
                } else {
                    footerP.innerHTML = '&copy; 2026 MHung. All rights reserved. <a href="../index.html">Quay v\u1EC1 Trang ch\u1EE7 (Home)</a> | <a href="./delete-account.html">X\u00F3a t\u00E0i kho\u1EA3n (Delete Account)</a> | <a href="../qrcode/privacy.html">QR Code Scanner Policy</a>';
                }
            }
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', applySeasonalTexts);
    } else {
        applySeasonalTexts();
    }
})();
