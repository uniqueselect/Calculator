(function () {
    var DEFAULT_THEME = "#FF7847";
    var SUPPORT = {
        btc: { label: "BTC Network (Native SegWit)", address: "bc1q7r5hnwsxkz9krrekkwvs0xalapumsjca27su4j" },
        bnb: { label: "BNB Smart Chain (BEP20)", address: "0x5a696aa4e9d9a83b25198151cf37a5c8c4621f34" },
        polygon: { label: "Polygon Network (POL / MATIC)", address: "0x5a696aa4e9d9a83b25198151cf37a5c8c4621f34" },
        ethereum: { label: "Ethereum Network (ERC20)", address: "0x5a696aa4e9d9a83b25198151cf37a5c8c4621f34" },
        usdc: { label: "USDC · Ethereum / Polygon / BNB", address: "0x5a696aa4e9d9a83b25198151cf37a5c8c4621f34" },
        usdt: { label: "USDT · Ethereum / Polygon / BNB", address: "0x5a696aa4e9d9a83b25198151cf37a5c8c4621f34" }
    };

    var CONVERTER_DATA = {
        length: {
            defFrom: "m",
            defTo: "ft",
            units: [
                { id: "mm", name: "Millimeter (mm)", factor: 0.001 },
                { id: "cm", name: "Centimeter (cm)", factor: 0.01 },
                { id: "m", name: "Meter (m)", factor: 1 },
                { id: "km", name: "Kilometer (km)", factor: 1000 },
                { id: "in", name: "Inch (in)", factor: 0.0254 },
                { id: "ft", name: "Foot (ft)", factor: 0.3048 },
                { id: "yd", name: "Yard (yd)", factor: 0.9144 },
                { id: "mi", name: "Mile (mi)", factor: 1609.344 }
            ]
        },
        weight: {
            defFrom: "kg",
            defTo: "lb",
            units: [
                { id: "mg", name: "Milligram (mg)", factor: 0.000001 },
                { id: "g", name: "Gram (g)", factor: 0.001 },
                { id: "kg", name: "Kilogram (kg)", factor: 1 },
                { id: "t", name: "Metric Ton (t)", factor: 1000 },
                { id: "oz", name: "Ounce (oz)", factor: 0.028349523125 },
                { id: "lb", name: "Pound (lb)", factor: 0.45359237 }
            ]
        },
        temp: {
            defFrom: "c",
            defTo: "f",
            units: [
                { id: "c", name: "Celsius (°C)" },
                { id: "f", name: "Fahrenheit (°F)" },
                { id: "k", name: "Kelvin (K)" }
            ]
        },
        data: {
            defFrom: "gb",
            defTo: "mb",
            units: [
                { id: "b", name: "Byte (B)", factor: 1 },
                { id: "kb", name: "Kilobyte (KB)", factor: 1000 },
                { id: "mb", name: "Megabyte (MB)", factor: 1000000 },
                { id: "gb", name: "Gigabyte (GB)", factor: 1000000000 },
                { id: "tb", name: "Terabyte (TB)", factor: 1000000000000 },
                { id: "kib", name: "Kibibyte (KiB)", factor: 1024 },
                { id: "mib", name: "Mebibyte (MiB)", factor: 1048576 },
                { id: "gib", name: "Gibibyte (GiB)", factor: 1073741824 }
            ]
        },
        speed: {
            defFrom: "kmh",
            defTo: "mph",
            units: [
                { id: "ms", name: "Meters/sec (m/s)", factor: 1 },
                { id: "kmh", name: "Km/hour (km/h)", factor: 1 / 3.6 },
                { id: "mph", name: "Miles/hour (mph)", factor: 0.44704 },
                { id: "kn", name: "Knots (kn)", factor: 0.514444444444 }
            ]
        },
        time: {
            defFrom: "hr",
            defTo: "min",
            units: [
                { id: "ms", name: "Millisecond (ms)", factor: 0.001 },
                { id: "s", name: "Second (s)", factor: 1 },
                { id: "min", name: "Minute (min)", factor: 60 },
                { id: "hr", name: "Hour (hr)", factor: 3600 },
                { id: "day", name: "Day (d)", factor: 86400 },
                { id: "wk", name: "Week (wk)", factor: 604800 }
            ]
        },
        area: {
            defFrom: "sqm",
            defTo: "sqft",
            units: [
                { id: "sqmm", name: "Sq. Millimeter (mm²)", factor: 0.000001 },
                { id: "sqcm", name: "Sq. Centimeter (cm²)", factor: 0.0001 },
                { id: "sqm", name: "Sq. Meter (m²)", factor: 1 },
                { id: "sqkm", name: "Sq. Kilometer (km²)", factor: 1000000 },
                { id: "sqft", name: "Sq. Foot (ft²)", factor: 0.09290304 },
                { id: "ac", name: "Acre (ac)", factor: 4046.8564224 },
                { id: "ha", name: "Hectare (ha)", factor: 10000 }
            ]
        },
        volume: {
            defFrom: "l",
            defTo: "gal",
            units: [
                { id: "ml", name: "Milliliter (mL)", factor: 0.001 },
                { id: "l", name: "Liter (L)", factor: 1 },
                { id: "gal", name: "US Gallon (gal)", factor: 3.785411784 },
                { id: "qt", name: "US Quart (qt)", factor: 0.946352946 },
                { id: "pt", name: "US Pint (pt)", factor: 0.473176473 },
                { id: "cup", name: "US Cup (cup)", factor: 0.2365882365 },
                { id: "floz", name: "Fluid Ounce (fl oz)", factor: 0.0295735295625 }
            ]
        }
    };

    var STORAGE_THEME = "uniqueSelectCalculator.theme";
    var STORAGE_HAPTIC = "uniqueSelectCalculator.haptic";
    var STORAGE_HISTORY = "uniqueSelectCalculator.history";
    var STORAGE_MEMORY = "uniqueSelectCalculator.memory";
    var STORAGE_ANGLE = "uniqueSelectCalculator.angle";

    var tokens = [];
    var ansValue = 0;
    var memoryValue = 0;
    var angleMode = "DEG";
    var sciMode = false;
    var secondMode = false;
    var justEvaluated = false;
    var lastRawResult = "0";
    var hapticEnabled = true;
    var historyList = [];
    var convInputStr = "1";
    var convLastRawOutput = "3.28084";
    var toastTimer = 0;

    function $(id) {
        return document.getElementById(id);
    }

    function tapFeedback() {
        if (hapticEnabled && window.AndroidCalculator && window.AndroidCalculator.hapticTap) {
            try { window.AndroidCalculator.hapticTap(); } catch (ignored) {}
        }
    }

    function showToast(msg) {
        var toast = $("toast");
        toast.textContent = msg;
        toast.className = "toast show";
        window.clearTimeout(toastTimer);
        toastTimer = window.setTimeout(function () {
            toast.className = "toast";
        }, 2200);
    }

    function copyToClipboard(text, label) {
        var val = String(text || "");
        if (!val) return;
        if (window.AndroidCalculator && window.AndroidCalculator.copyText) {
            window.AndroidCalculator.copyText(val);
            showToast(label || ("Copied " + val));
            return;
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(val);
        }
        showToast(label || ("Copied " + val));
    }

    function validHex(value) {
        var hex = (value || "").replace(/\s/g, "");
        if (hex && hex.charAt(0) !== "#") hex = "#" + hex;
        return /^#[0-9a-fA-F]{6}$/.test(hex) ? hex.toUpperCase() : null;
    }

    function linearizeChannel(c) {
        var s = c / 255;
        return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    }

    function pickOnAccent(r, g, b) {
        var lum = 0.2126 * linearizeChannel(r) + 0.7152 * linearizeChannel(g) + 0.0722 * linearizeChannel(b);
        var contrastDark = (lum + 0.05) / (0.008 + 0.05);
        var contrastLight = (1.0 + 0.05) / (lum + 0.05);
        return contrastDark >= contrastLight ? "#0b0e17" : "#ffffff";
    }

    function applyTheme(value, save) {
        var hex = validHex(value);
        if (!hex) return false;
        var r = parseInt(hex.substr(1, 2), 16);
        var g = parseInt(hex.substr(3, 2), 16);
        var b = parseInt(hex.substr(5, 2), 16);
        var onAccent = pickOnAccent(r, g, b);
        var dimBg = "rgba(" + r + "," + g + "," + b + ",0.16)";
        var dimBorder = "rgba(" + r + "," + g + "," + b + ",0.38)";
        var opBg = "rgba(" + r + "," + g + "," + b + ",0.14)";
        var opActive = "rgba(" + r + "," + g + "," + b + ",0.26)";

        var root = document.documentElement;
        if (root && root.style && root.style.setProperty) {
            root.style.setProperty("--accent", hex);
            root.style.setProperty("--accent-rgb", r + "," + g + "," + b);
            root.style.setProperty("--accent-dim", dimBg);
            root.style.setProperty("--on-accent", onAccent);
        }

        var style = $("dynamicTheme");
        if (!style) {
            style = document.createElement("style");
            style.id = "dynamicTheme";
            document.getElementsByTagName("head")[0].appendChild(style);
        }
        style.textContent =
            ".brand-icon,.result-text,.conv-value-out,.history-copy-btn,.bottom-opt-btn svg,.empty-glyph,.crypto-coin-badge,.about-icon-badge,.about-ver,.conv-action-accent,.btn-copy-crypto{color:" + hex + "!important;}" +
            ".state-accent,.quick-pill.active,.key-sci-alt.active,.conv-badge-accent{background-color:" + dimBg + "!important;border-color:" + dimBorder + "!important;color:" + hex + "!important;}" +
            ".key-op{background-color:" + opBg + "!important;border-color:" + dimBorder + "!important;color:" + hex + "!important;}" +
            ".key-op:active{background-color:" + opActive + "!important;}" +
            ".key-eq,.tab-badge,.btn-modal-save{background-color:" + hex + "!important;border-color:" + hex + "!important;color:" + onAccent + "!important;}" +
            ".conv-card-from,.conv-action-accent,.btn-copy-crypto{border-color:" + dimBorder + "!important;}" +
            ".conv-action-accent,.btn-copy-crypto{background-color:" + dimBg + "!important;}";

        $("themePreview").style.backgroundColor = hex;
        $("themeHex").value = hex;
        if (save) {
            try { localStorage.setItem(STORAGE_THEME, hex); } catch (ignored) {}
            if (window.AndroidCalculator && window.AndroidCalculator.saveThemeColor) {
                window.AndroidCalculator.saveThemeColor(hex);
            }
        }
        return true;
    }

    function updateModalFlag() {
        var overlays = document.querySelectorAll(".modal-overlay");
        var anyOpen = false;
        for (var i = 0; i < overlays.length; i++) {
            if (overlays[i].style.display === "flex") {
                anyOpen = true;
                break;
            }
        }
        if (window.AndroidCalculator && window.AndroidCalculator.setModalOpen) {
            window.AndroidCalculator.setModalOpen(anyOpen);
        }
    }

    function openModal(id) {
        $(id).style.display = "flex";
        updateModalFlag();
    }

    function closeModal(id) {
        $(id).style.display = "none";
        updateModalFlag();
    }

    window.closeTopModal = function () {
        var overlays = document.querySelectorAll(".modal-overlay");
        for (var i = overlays.length - 1; i >= 0; i--) {
            if (overlays[i].style.display === "flex") {
                overlays[i].style.display = "none";
                break;
            }
        }
        updateModalFlag();
    };

    function switchTab(tabId) {
        tapFeedback();
        var btns = document.querySelectorAll(".tab-btn");
        for (var i = 0; i < btns.length; i++) {
            var isTarget = btns[i].getAttribute("data-tab") === tabId;
            btns[i].className = "tab-btn" + (isTarget ? " active" : "");
        }
        var panels = document.querySelectorAll(".tab-panel");
        for (var j = 0; j < panels.length; j++) {
            var show = panels[j].id === tabId;
            panels[j].className = "tab-panel" + (show ? " active" : "");
        }
        if (tabId === "tab-history") {
            renderHistory();
        }
    }

    /* ---------------- NUMBER FORMATTING ---------------- */
    function cleanFloat(num) {
        if (!isFinite(num) || isNaN(num)) return num;
        if (Math.abs(num) < 1e-13) return 0;
        var rounded = Number(num.toPrecision(12));
        return rounded === 0 ? 0 : rounded;
    }

    function formatRawNumber(num) {
        if (isNaN(num)) return "Error";
        if (!isFinite(num)) return num > 0 ? "Infinity" : "-Infinity";
        var cleaned = cleanFloat(num);
        if (cleaned === 0) return "0";
        var abs = Math.abs(cleaned);
        if (abs >= 1e12 || (abs > 0 && abs < 1e-7)) {
            return cleaned.toExponential(6).replace(/\.?0+e/, "e");
        }
        return String(cleaned);
    }

    function formatDisplayNumber(num) {
        var raw = formatRawNumber(num);
        if (raw === "Error" || raw === "Infinity" || raw === "-Infinity" || raw.indexOf("e") !== -1) {
            return raw;
        }
        var parts = raw.split(".");
        var intPart = parts[0];
        var sign = "";
        if (intPart.charAt(0) === "-") {
            sign = "-";
            intPart = intPart.substring(1);
        }
        var withCommas = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        return parts.length > 1 ? (sign + withCommas + "." + parts[1]) : (sign + withCommas);
    }

    /* ---------------- RECURSIVE-DESCENT MATH PARSER ---------------- */
    function isDigitChar(ch) {
        return ch >= "0" && ch <= "9";
    }

    function isOperatorToken(tok) {
        return tok === "+" || tok === "−" || tok === "×" || tok === "÷" || tok === "^";
    }

    function isFuncOpenToken(tok) {
        return tok === "sin(" || tok === "cos(" || tok === "tan(" ||
            tok === "asin(" || tok === "acos(" || tok === "atan(" ||
            tok === "ln(" || tok === "log(" || tok === "√(" ||
            tok === "∛(" || tok === "e^(" || tok === "10^(";
    }

    function isOperandEndToken(tok) {
        if (!tok) return false;
        var last = tok.charAt(tok.length - 1);
        return isDigitChar(last) || tok === ")" || tok === "π" || tok === "e" ||
            tok === "ANS" || tok === "%" || tok === "!";
    }

    function countOpenParens(arr) {
        var open = 0;
        for (var i = 0; i < arr.length; i++) {
            var t = arr[i];
            if (t === "(" || isFuncOpenToken(t)) open++;
            else if (t === ")" && open > 0) open--;
        }
        return open;
    }

    function tokenizeForEval(tokArray) {
        var out = [];
        var i = 0;
        while (i < tokArray.length) {
            var t = tokArray[i];
            if (isDigitChar(t) || t === ".") {
                var numStr = "";
                while (i < tokArray.length && (isDigitChar(tokArray[i]) || tokArray[i] === ".")) {
                    numStr += tokArray[i];
                    i++;
                }
                if (numStr === ".") numStr = "0";
                out.push({ type: "num", val: parseFloat(numStr) });
                continue;
            }
            if (t === "π") {
                out.push({ type: "num", val: Math.PI });
            } else if (t === "e") {
                out.push({ type: "num", val: Math.E });
            } else if (t === "ANS") {
                out.push({ type: "num", val: ansValue });
            } else if (t === "e^(") {
                out.push({ type: "func", name: "exp" });
                out.push({ type: "lparen" });
            } else if (t === "10^(") {
                out.push({ type: "func", name: "pow10" });
                out.push({ type: "lparen" });
            } else if (isFuncOpenToken(t)) {
                out.push({ type: "func", name: t.substring(0, t.length - 1) });
                out.push({ type: "lparen" });
            } else if (t === "(") {
                out.push({ type: "lparen" });
            } else if (t === ")") {
                out.push({ type: "rparen" });
            } else if (t === "+" || t === "−" || t === "×" || t === "÷" || t === "^" || t === "%" || t === "!") {
                out.push({ type: "op", val: t });
            }
            i++;
        }

        // Insert implicit multiplication tokens where mathematically implied
        var withImplicit = [];
        for (var j = 0; j < out.length; j++) {
            var cur = out[j];
            if (j > 0) {
                var prev = out[j - 1];
                var prevEndsVal = prev.type === "num" || prev.type === "rparen" ||
                    (prev.type === "op" && (prev.val === "%" || prev.val === "!"));
                var curStartsVal = cur.type === "num" || cur.type === "lparen" || cur.type === "func";
                if (prevEndsVal && curStartsVal) {
                    withImplicit.push({ type: "op", val: "×" });
                }
            }
            withImplicit.push(cur);
        }
        return withImplicit;
    }

    function factorial(n) {
        if (n < 0 || Math.floor(n) !== n) throw new Error("Domain");
        if (n > 170) return Infinity;
        var res = 1;
        for (var i = 2; i <= n; i++) res *= i;
        return res;
    }

    function applyTrigFunc(name, val) {
        if (name === "sin") {
            if (angleMode === "DEG") {
                var m = ((val % 360) + 360) % 360;
                if (m === 0 || m === 180) return 0;
                return Math.sin(val * Math.PI / 180);
            }
            return Math.sin(val);
        }
        if (name === "cos") {
            if (angleMode === "DEG") {
                var mc = ((val % 360) + 360) % 360;
                if (mc === 90 || mc === 270) return 0;
                return Math.cos(val * Math.PI / 180);
            }
            return Math.cos(val);
        }
        if (name === "tan") {
            if (angleMode === "DEG") {
                var mt = ((val % 360) + 360) % 360;
                if (mt === 90 || mt === 270) throw new Error("Undefined");
                if (mt === 0 || mt === 180) return 0;
                return Math.tan(val * Math.PI / 180);
            }
            var c = Math.cos(val);
            if (Math.abs(c) < 1e-15) throw new Error("Undefined");
            return Math.tan(val);
        }
        if (name === "asin") {
            if (val < -1 || val > 1) throw new Error("Domain");
            var r1 = Math.asin(val);
            return angleMode === "DEG" ? r1 * 180 / Math.PI : r1;
        }
        if (name === "acos") {
            if (val < -1 || val > 1) throw new Error("Domain");
            var r2 = Math.acos(val);
            return angleMode === "DEG" ? r2 * 180 / Math.PI : r2;
        }
        if (name === "atan") {
            var r3 = Math.atan(val);
            return angleMode === "DEG" ? r3 * 180 / Math.PI : r3;
        }
        if (name === "ln") {
            if (val <= 0) throw new Error("Domain");
            return Math.log(val);
        }
        if (name === "log") {
            if (val <= 0) throw new Error("Domain");
            return Math.log(val) / Math.LN10;
        }
        if (name === "√") {
            if (val < 0) throw new Error("Domain");
            return Math.sqrt(val);
        }
        if (name === "∛") {
            return val < 0 ? -Math.pow(-val, 1 / 3) : Math.pow(val, 1 / 3);
        }
        if (name === "exp") {
            return Math.exp(val);
        }
        if (name === "pow10") {
            return Math.pow(10, val);
        }
        throw new Error("Syntax");
    }

    function evaluateTokens(tokArray) {
        if (!tokArray || tokArray.length === 0) return { ok: true, value: 0, empty: true };
        var work = tokArray.slice();
        // Auto-close unmatched open parentheses
        var missing = countOpenParens(work);
        for (var p = 0; p < missing; p++) work.push(")");

        var stream = tokenizeForEval(work);
        var pos = 0;

        function peek() {
            return pos < stream.length ? stream[pos] : null;
        }
        function next() {
            return stream[pos++];
        }

        function parseExpr() {
            var left = parseTerm();
            while (peek() && peek().type === "op" && (peek().val === "+" || peek().val === "−")) {
                var op = next().val;
                var right = parseTerm();
                left = op === "+" ? left + right : left - right;
            }
            return left;
        }

        function parseTerm() {
            var left = parseUnary();
            while (peek() && peek().type === "op" && (peek().val === "×" || peek().val === "÷")) {
                var op = next().val;
                var right = parseUnary();
                if (op === "÷") {
                    if (right === 0) throw new Error("Divide by 0");
                    left = left / right;
                } else {
                    left = left * right;
                }
            }
            return left;
        }

        function parseUnary() {
            if (peek() && peek().type === "op" && (peek().val === "+" || peek().val === "−")) {
                var op = next().val;
                var val = parseUnary();
                return op === "−" ? -val : val;
            }
            return parsePower();
        }

        function parsePower() {
            var base = parsePostfix();
            if (peek() && peek().type === "op" && peek().val === "^") {
                next();
                var exp = parseUnary();
                var res = Math.pow(base, exp);
                if (isNaN(res)) throw new Error("Domain");
                return res;
            }
            return base;
        }

        function parsePostfix() {
            var val = parsePrimary();
            while (peek() && peek().type === "op" && (peek().val === "%" || peek().val === "!")) {
                var op = next().val;
                if (op === "%") val = val / 100;
                else val = factorial(val);
            }
            return val;
        }

        function parsePrimary() {
            var tok = peek();
            if (!tok) throw new Error("Incomplete");
            if (tok.type === "num") {
                next();
                return tok.val;
            }
            if (tok.type === "func") {
                var fname = next().name;
                if (!peek() || peek().type !== "lparen") throw new Error("Syntax");
                next();
                var inner = parseExpr();
                if (!peek() || peek().type !== "rparen") throw new Error("Syntax");
                next();
                return applyTrigFunc(fname, inner);
            }
            if (tok.type === "lparen") {
                next();
                var v = parseExpr();
                if (!peek() || peek().type !== "rparen") throw new Error("Syntax");
                next();
                return v;
            }
            throw new Error("Syntax");
        }

        try {
            var val = parseExpr();
            if (pos < stream.length) throw new Error("Syntax");
            if (isNaN(val)) throw new Error("Error");
            if (!isFinite(val)) throw new Error("Overflow");
            return { ok: true, value: cleanFloat(val) };
        } catch (err) {
            return { ok: false, error: err && err.message ? err.message : "Error" };
        }
    }

    /* ---------------- EXPRESSION DISPLAY & INPUT ---------------- */
    function tokensToString(arr) {
        if (!arr || arr.length === 0) return "0";
        var s = "";
        for (var i = 0; i < arr.length; i++) {
            s += arr[i];
        }
        return s;
    }

    function updateCalculatorView() {
        var exprEl = $("exprDisplay");
        var resEl = $("resultText");
        var text = tokensToString(tokens);
        exprEl.textContent = text;

        if (text.length > 26) exprEl.className = "expr-display expr-xs";
        else if (text.length > 18) exprEl.className = "expr-display expr-sm";
        else if (text.length > 12) exprEl.className = "expr-display expr-md";
        else exprEl.className = "expr-display";

        var evalRes = evaluateTokens(tokens);
        if (evalRes.ok) {
            var disp = formatDisplayNumber(evalRes.value);
            lastRawResult = formatRawNumber(evalRes.value);
            resEl.textContent = justEvaluated ? disp : ("= " + disp);
            resEl.className = "result-text" + (justEvaluated ? " result-final" : "");
        } else {
            if (justEvaluated) {
                resEl.textContent = evalRes.error;
                resEl.className = "result-text result-err";
            } else {
                resEl.textContent = tokens.length ? "…" : "= 0";
                resEl.className = "result-text";
            }
        }

        $("badgeMode").textContent = sciMode ? "SCI" : "STD";
        $("badgeAngle").textContent = angleMode;
        $("btnToggleAngle").textContent = angleMode;
        $("btnToggleSci").className = "quick-pill" + (sciMode ? " active" : "");
        $("ansValChip").textContent = formatDisplayNumber(ansValue);

        var memBadge = $("badgeMem");
        if (memoryValue !== 0) {
            memBadge.style.display = "inline-block";
            memBadge.textContent = "M: " + formatDisplayNumber(memoryValue);
        } else {
            memBadge.style.display = "none";
        }
    }

    function currentNumberHasDot() {
        for (var i = tokens.length - 1; i >= 0; i--) {
            var t = tokens[i];
            if (t === ".") return true;
            if (!isDigitChar(t)) return false;
        }
        return false;
    }

    function appendNumberValue(numVal) {
        var str = formatRawNumber(numVal);
        if (str === "Error" || str === "Infinity" || str === "-Infinity") return;
        if (justEvaluated) {
            tokens = [];
            justEvaluated = false;
        }
        if (str.charAt(0) === "-") {
            tokens.push("(");
            tokens.push("−");
            for (var i = 1; i < str.length; i++) tokens.push(str.charAt(i));
            tokens.push(")");
        } else {
            for (var j = 0; j < str.length; j++) tokens.push(str.charAt(j));
        }
        updateCalculatorView();
    }

    function handleCalcKey(key) {
        tapFeedback();
        if (key === "AC") {
            tokens = [];
            justEvaluated = false;
            updateCalculatorView();
            return;
        }
        if (key === "BACK") {
            if (justEvaluated) {
                justEvaluated = false;
            }
            if (tokens.length > 0) tokens.pop();
            updateCalculatorView();
            return;
        }
        if (key === "=") {
            if (tokens.length === 0) return;
            var res = evaluateTokens(tokens);
            if (res.ok) {
                var exprStr = tokensToString(tokens);
                ansValue = res.value;
                var formatted = formatDisplayNumber(res.value);
                var raw = formatRawNumber(res.value);
                saveHistoryItem(exprStr, formatted, raw);
                justEvaluated = true;
                updateCalculatorView();
            } else {
                justEvaluated = true;
                updateCalculatorView();
                showToast(res.error);
            }
            return;
        }
        if (key === "()") {
            if (justEvaluated) {
                tokens = [];
                justEvaluated = false;
            }
            var open = countOpenParens(tokens);
            var lastTok = tokens.length ? tokens[tokens.length - 1] : null;
            if (open > 0 && isOperandEndToken(lastTok)) {
                tokens.push(")");
            } else {
                tokens.push("(");
            }
            updateCalculatorView();
            return;
        }
        if (key === "+" || key === "−" || key === "×" || key === "÷") {
            if (justEvaluated) {
                tokens = ["ANS"];
                justEvaluated = false;
            }
            if (tokens.length === 0) {
                if (key === "−") tokens.push("−");
                else {
                    tokens.push("ANS");
                    tokens.push(key);
                }
                updateCalculatorView();
                return;
            }
            var prev = tokens[tokens.length - 1];
            if (isOperatorToken(prev)) {
                if (key === "−" && prev !== "−" && prev !== "+") {
                    tokens.push("−");
                } else if (tokens.length >= 2 && isOperatorToken(tokens[tokens.length - 2]) && prev === "−") {
                    tokens.pop();
                    tokens[tokens.length - 1] = key;
                } else {
                    tokens[tokens.length - 1] = key;
                }
            } else if ((prev === "(" || isFuncOpenToken(prev)) && key !== "−") {
                return;
            } else {
                tokens.push(key);
            }
            updateCalculatorView();
            return;
        }
        if (key === "%") {
            if (justEvaluated) {
                tokens = ["ANS"];
                justEvaluated = false;
            }
            var lp = tokens.length ? tokens[tokens.length - 1] : null;
            if (isOperandEndToken(lp)) {
                tokens.push("%");
                updateCalculatorView();
            }
            return;
        }
        if (key === ".") {
            if (justEvaluated) {
                tokens = [];
                justEvaluated = false;
            }
            if (!currentNumberHasDot()) {
                var beforeDot = tokens.length ? tokens[tokens.length - 1] : null;
                if (!beforeDot || !isDigitChar(beforeDot)) {
                    tokens.push("0");
                }
                tokens.push(".");
                updateCalculatorView();
            }
            return;
        }
        // Digits 0-9
        if (isDigitChar(key)) {
            if (justEvaluated) {
                tokens = [];
                justEvaluated = false;
            }
            // Avoid redundant leading zeros like 00
            if (tokens.length === 1 && tokens[0] === "0") {
                tokens[0] = key;
            } else if (tokens.length >= 2 && tokens[tokens.length - 1] === "0" && !isDigitChar(tokens[tokens.length - 2]) && tokens[tokens.length - 2] !== ".") {
                tokens[tokens.length - 1] = key;
            } else {
                tokens.push(key);
            }
            updateCalculatorView();
        }
    }

    function handleNegate() {
        tapFeedback();
        if (justEvaluated) {
            tokens = ["ANS"];
            justEvaluated = false;
        }
        if (tokens.length === 0) {
            tokens.push("−");
            updateCalculatorView();
            return;
        }
        // Check if expression ends with (-digits) -> unwrap
        var endIdx = tokens.length - 1;
        if (tokens[endIdx] === ")") {
            var scan = endIdx - 1;
            while (scan >= 0 && (isDigitChar(tokens[scan]) || tokens[scan] === ".")) scan--;
            if (scan >= 1 && tokens[scan] === "−" && tokens[scan - 1] === "(") {
                var numSlice = tokens.slice(scan + 1, endIdx);
                tokens.splice(scan - 1, endIdx - (scan - 1) + 1);
                for (var k = 0; k < numSlice.length; k++) tokens.push(numSlice[k]);
                updateCalculatorView();
                return;
            }
        }
        // Check if trailing number exists -> wrap in (-number)
        var nStart = tokens.length;
        while (nStart > 0 && (isDigitChar(tokens[nStart - 1]) || tokens[nStart - 1] === ".")) {
            nStart--;
        }
        if (nStart < tokens.length) {
            var digits = tokens.slice(nStart);
            if (nStart >= 1 && tokens[nStart - 1] === "−" && (nStart === 1 || isOperatorToken(tokens[nStart - 2]) || tokens[nStart - 2] === "(" || isFuncOpenToken(tokens[nStart - 2]))) {
                tokens.splice(nStart - 1, 1);
            } else {
                tokens.splice(nStart, digits.length, "(", "−");
                for (var d = 0; d < digits.length; d++) tokens.push(digits[d]);
                tokens.push(")");
            }
        } else if (tokens[tokens.length - 1] === "−") {
            tokens.pop();
        } else {
            tokens.push("(", "−");
        }
        updateCalculatorView();
    }

    function handleSciKey(actionName) {
        tapFeedback();
        if (actionName === "pi" || actionName === "e") {
            if (justEvaluated) {
                tokens = [];
                justEvaluated = false;
            }
            tokens.push(actionName === "pi" ? "π" : "e");
            updateCalculatorView();
            return;
        }
        if (actionName === "sq") {
            if (justEvaluated) {
                tokens = ["ANS"];
                justEvaluated = false;
            }
            if (tokens.length && isOperandEndToken(tokens[tokens.length - 1])) {
                tokens.push("^", "2");
                updateCalculatorView();
            }
            return;
        }
        if (actionName === "pow") {
            if (justEvaluated) {
                tokens = ["ANS"];
                justEvaluated = false;
            }
            if (tokens.length && isOperandEndToken(tokens[tokens.length - 1])) {
                tokens.push("^");
                updateCalculatorView();
            }
            return;
        }
        if (actionName === "fact") {
            if (justEvaluated) {
                tokens = ["ANS"];
                justEvaluated = false;
            }
            if (tokens.length && isOperandEndToken(tokens[tokens.length - 1])) {
                tokens.push("!");
                updateCalculatorView();
            }
            return;
        }
        if (actionName === "inv") {
            if (justEvaluated) {
                tokens = ["ANS"];
                justEvaluated = false;
            }
            if (tokens.length === 0) {
                tokens.push("1", "÷");
            } else {
                tokens.push("÷");
            }
            updateCalculatorView();
            return;
        }
        var map = {
            sin: "sin(", cos: "cos(", tan: "tan(",
            asin: "asin(", acos: "acos(", atan: "atan(",
            ln: "ln(", log: "log(", sqrt: "√(", cbrt: "∛(",
            exp: "e^(", pow10: "10^("
        };
        if (map[actionName]) {
            if (justEvaluated) {
                var prevAns = tokens.slice();
                tokens = [map[actionName]];
                for (var i = 0; i < prevAns.length; i++) tokens.push(prevAns[i]);
                tokens.push(")");
                justEvaluated = false;
            } else {
                tokens.push(map[actionName]);
            }
            updateCalculatorView();
        }
    }

    function refreshSciLabels() {
        var buttons = document.querySelectorAll(".key-sci[data-sci]");
        var labelMap = {
            sin: "sin", cos: "cos", tan: "tan", ln: "ln",
            sqrt: "√", sq: "x²", pow: "xʸ", pi: "π", e: "e",
            asin: "sin⁻¹", acos: "cos⁻¹", atan: "tan⁻¹", log: "log",
            cbrt: "∛", fact: "n!", inv: "1/x", exp: "eˣ", pow10: "10ˣ"
        };
        for (var i = 0; i < buttons.length; i++) {
            var b = buttons[i];
            var key = secondMode ? b.getAttribute("data-alt") : b.getAttribute("data-sci");
            b.textContent = labelMap[key] || key;
        }
        $("btnSciSecond").className = "key-sci key-sci-alt" + (secondMode ? " active" : "");
    }

    /* ---------------- HISTORY ---------------- */
    function loadHistory() {
        try {
            var raw = localStorage.getItem(STORAGE_HISTORY);
            historyList = raw ? JSON.parse(raw) : [];
            if (!Array.isArray(historyList)) historyList = [];
        } catch (ignored) {
            historyList = [];
        }
        updateHistoryBadge();
    }

    function saveHistoryItem(expr, displayRes, rawRes) {
        var now = new Date();
        var h = now.getHours();
        var m = now.getMinutes();
        var am = h >= 12 ? "PM" : "AM";
        h = h % 12 || 12;
        var timeStr = h + ":" + (m < 10 ? "0" : "") + m + " " + am;

        // Avoid repeating identical top entry
        if (historyList.length > 0 && historyList[0].expr === expr && historyList[0].raw === rawRes) {
            return;
        }
        historyList.unshift({
            expr: expr,
            display: displayRes,
            raw: rawRes,
            time: timeStr
        });
        if (historyList.length > 100) historyList.length = 100;
        try { localStorage.setItem(STORAGE_HISTORY, JSON.stringify(historyList)); } catch (ignored) {}
        updateHistoryBadge();
    }

    function updateHistoryBadge() {
        $("tabHistoryCount").textContent = String(historyList.length);
        $("historyMeta").textContent = historyList.length + " saved · Stored on device";
    }

    function loadExpressionFromString(str) {
        tokens = [];
        var i = 0;
        var prefixes = ["asin(", "acos(", "atan(", "sin(", "cos(", "tan(", "log(", "ln(", "10^(", "e^(", "ANS", "√(", "∛("];
        while (i < str.length) {
            var matched = false;
            for (var p = 0; p < prefixes.length; p++) {
                var pre = prefixes[p];
                if (str.substr(i, pre.length) === pre) {
                    tokens.push(pre);
                    i += pre.length;
                    matched = true;
                    break;
                }
            }
            if (!matched) {
                tokens.push(str.charAt(i));
                i++;
            }
        }
    }

    function renderHistory() {
        var box = $("historyList");
        while (box.firstChild) box.removeChild(box.firstChild);
        updateHistoryBadge();

        if (historyList.length === 0) {
            var empty = document.createElement("div");
            empty.className = "empty-state-box";
            empty.innerHTML = '<div class="empty-glyph">◷</div><div class="empty-title">No calculations yet.</div><div class="empty-sub">Tap = in Calc to save calculations here.</div>';
            box.appendChild(empty);
            return;
        }

        for (var i = 0; i < historyList.length; i++) {
            (function (item) {
                var row = document.createElement("div");
                row.className = "history-row";

                var mainBtn = document.createElement("button");
                mainBtn.type = "button";
                mainBtn.className = "history-row-main";

                var exprEl = document.createElement("div");
                exprEl.className = "history-expr";
                exprEl.textContent = item.expr;

                var resLine = document.createElement("div");
                resLine.className = "history-res-line";
                var resEl = document.createElement("span");
                resEl.className = "history-res";
                resEl.textContent = "= " + item.display;
                var timeEl = document.createElement("span");
                timeEl.className = "history-time";
                timeEl.textContent = item.time || "";
                resLine.appendChild(resEl);
                resLine.appendChild(timeEl);

                mainBtn.appendChild(exprEl);
                mainBtn.appendChild(resLine);
                mainBtn.addEventListener("click", function () {
                    tapFeedback();
                    loadExpressionFromString(item.expr);
                    ansValue = parseFloat(item.raw) || 0;
                    justEvaluated = false;
                    updateCalculatorView();
                    switchTab("tab-calc");
                    showToast("Loaded into Calculator");
                });

                var copyBtn = document.createElement("button");
                copyBtn.type = "button";
                copyBtn.className = "history-copy-btn";
                copyBtn.textContent = "Copy";
                copyBtn.addEventListener("click", function () {
                    tapFeedback();
                    copyToClipboard(item.raw, "Copied " + item.display);
                });

                row.appendChild(mainBtn);
                row.appendChild(copyBtn);
                box.appendChild(row);
            })(historyList[i]);
        }
    }

    /* ---------------- UNIT CONVERTER ---------------- */
    function populateConverterUnits() {
        var catKey = $("convCategory").value;
        var cat = CONVERTER_DATA[catKey];
        var fromSel = $("convFromUnit");
        var toSel = $("convToUnit");
        while (fromSel.firstChild) fromSel.removeChild(fromSel.firstChild);
        while (toSel.firstChild) toSel.removeChild(toSel.firstChild);

        for (var i = 0; i < cat.units.length; i++) {
            var u = cat.units[i];
            var o1 = document.createElement("option");
            o1.value = u.id;
            o1.textContent = u.name;
            fromSel.appendChild(o1);

            var o2 = document.createElement("option");
            o2.value = u.id;
            o2.textContent = u.name;
            toSel.appendChild(o2);
        }
        fromSel.value = cat.defFrom;
        toSel.value = cat.defTo;
        runConversion();
    }

    function findUnit(cat, id) {
        for (var i = 0; i < cat.units.length; i++) {
            if (cat.units[i].id === id) return cat.units[i];
        }
        return cat.units[0];
    }

    function convertTemperature(val, fromId, toId) {
        var c = val;
        if (fromId === "f") c = (val - 32) * 5 / 9;
        else if (fromId === "k") c = val - 273.15;

        if (toId === "c") return c;
        if (toId === "f") return c * 9 / 5 + 32;
        return c + 273.15;
    }

    function runConversion() {
        var catKey = $("convCategory").value;
        var cat = CONVERTER_DATA[catKey];
        var fromId = $("convFromUnit").value;
        var toId = $("convToUnit").value;

        var num = parseFloat(convInputStr);
        if (isNaN(num)) num = 0;

        var resultVal;
        if (catKey === "temp") {
            resultVal = convertTemperature(num, fromId, toId);
        } else {
            var uFrom = findUnit(cat, fromId);
            var uTo = findUnit(cat, toId);
            resultVal = (num * uFrom.factor) / uTo.factor;
        }

        $("convInputVal").textContent = convInputStr;
        convLastRawOutput = formatRawNumber(resultVal);
        $("convOutputVal").textContent = formatDisplayNumber(resultVal);
    }

    function handleConverterKey(key) {
        tapFeedback();
        if (key === "SWAP") {
            var f = $("convFromUnit").value;
            $("convFromUnit").value = $("convToUnit").value;
            $("convToUnit").value = f;
            runConversion();
            return;
        }
        if (key === "AC") {
            convInputStr = "0";
            runConversion();
            return;
        }
        if (key === "BACK") {
            if (convInputStr.length <= 1 || (convInputStr.length === 2 && convInputStr.charAt(0) === "-")) {
                convInputStr = "0";
            } else {
                convInputStr = convInputStr.substring(0, convInputStr.length - 1);
            }
            runConversion();
            return;
        }
        if (key === "NEG") {
            if (convInputStr === "0") return;
            if (convInputStr.charAt(0) === "-") convInputStr = convInputStr.substring(1);
            else convInputStr = "-" + convInputStr;
            runConversion();
            return;
        }
        if (key === ".") {
            if (convInputStr.indexOf(".") === -1) convInputStr += ".";
            runConversion();
            return;
        }
        if (key === "00") {
            if (convInputStr === "0" || convInputStr === "-0") return;
            if (convInputStr.length < 15) convInputStr += "00";
            runConversion();
            return;
        }
        if (convInputStr === "0") convInputStr = key;
        else if (convInputStr === "-0") convInputStr = "-" + key;
        else if (convInputStr.length < 16) convInputStr += key;
        runConversion();
    }

    /* ---------------- SUPPORT & INIT ---------------- */
    function updateSupportDisplay() {
        var coin = $("selectCryptoCoin").value;
        var entry = SUPPORT[coin] || SUPPORT.btc;
        $("cryptoBadge").textContent = entry.label;
        $("cryptoAddressDisplay").textContent = entry.address;
    }

    function refreshHapticUi() {
        $("hapticLabel").textContent = hapticEnabled ? "Haptic: On" : "Haptic: Off";
    }

    function bindEvents() {
        var tabBtns = document.querySelectorAll(".tab-btn");
        for (var i = 0; i < tabBtns.length; i++) {
            tabBtns[i].addEventListener("click", function () {
                switchTab(this.getAttribute("data-tab"));
            });
        }

        // Main keypad
        var calcKeys = document.querySelectorAll(".key-btn[data-key]");
        for (var j = 0; j < calcKeys.length; j++) {
            calcKeys[j].addEventListener("click", function () {
                handleCalcKey(this.getAttribute("data-key"));
            });
        }

        // Scientific keypad
        var sciKeys = document.querySelectorAll(".key-sci[data-sci]");
        for (var s = 0; s < sciKeys.length; s++) {
            sciKeys[s].addEventListener("click", function () {
                var action = secondMode ? this.getAttribute("data-alt") : this.getAttribute("data-sci");
                handleSciKey(action);
            });
        }

        $("btnSciSecond").addEventListener("click", function () {
            tapFeedback();
            secondMode = !secondMode;
            refreshSciLabels();
        });

        $("btnToggleSci").addEventListener("click", function () {
            tapFeedback();
            sciMode = !sciMode;
            $("sciKeypad").style.display = sciMode ? "flex" : "none";
            updateCalculatorView();
        });

        $("btnToggleAngle").addEventListener("click", function () {
            tapFeedback();
            angleMode = angleMode === "DEG" ? "RAD" : "DEG";
            try { localStorage.setItem(STORAGE_ANGLE, angleMode); } catch (ignored) {}
            updateCalculatorView();
        });

        $("btnNegate").addEventListener("click", handleNegate);

        $("btnMemClear").addEventListener("click", function () {
            tapFeedback();
            memoryValue = 0;
            try { localStorage.setItem(STORAGE_MEMORY, "0"); } catch (ignored) {}
            updateCalculatorView();
            showToast("Memory cleared");
        });

        $("btnMemRecall").addEventListener("click", function () {
            tapFeedback();
            appendNumberValue(memoryValue);
        });

        $("btnMemAdd").addEventListener("click", function () {
            tapFeedback();
            var res = evaluateTokens(tokens);
            var addVal = res.ok ? res.value : ansValue;
            memoryValue = cleanFloat(memoryValue + addVal);
            try { localStorage.setItem(STORAGE_MEMORY, String(memoryValue)); } catch (ignored) {}
            updateCalculatorView();
            showToast("Added to memory: " + formatDisplayNumber(memoryValue));
        });

        $("btnAnsChip").addEventListener("click", function () {
            tapFeedback();
            if (justEvaluated) {
                tokens = [];
                justEvaluated = false;
            }
            tokens.push("ANS");
            updateCalculatorView();
        });

        $("resultDisplay").addEventListener("click", function () {
            tapFeedback();
            copyToClipboard(lastRawResult, "Copied " + lastRawResult);
        });

        // Converter
        $("convCategory").addEventListener("change", populateConverterUnits);
        $("convFromUnit").addEventListener("change", runConversion);
        $("convToUnit").addEventListener("change", runConversion);
        $("btnConvSwap").addEventListener("click", function () {
            handleConverterKey("SWAP");
        });
        $("btnConvCopy").addEventListener("click", function () {
            tapFeedback();
            copyToClipboard(convLastRawOutput, "Copied " + $("convOutputVal").textContent);
        });
        $("btnConvUse").addEventListener("click", function () {
            tapFeedback();
            var val = parseFloat(convLastRawOutput);
            if (!isNaN(val)) {
                tokens = [];
                justEvaluated = false;
                appendNumberValue(val);
                switchTab("tab-calc");
                showToast("Sent to Calculator");
            }
        });
        var convKeys = document.querySelectorAll(".conv-key[data-ckey]");
        for (var c = 0; c < convKeys.length; c++) {
            convKeys[c].addEventListener("click", function () {
                handleConverterKey(this.getAttribute("data-ckey"));
            });
        }

        // History actions
        $("btnHistoryUseLast").addEventListener("click", function () {
            tapFeedback();
            if (historyList.length === 0) {
                showToast("No saved calculations");
                return;
            }
            var val = parseFloat(historyList[0].raw);
            if (!isNaN(val)) {
                appendNumberValue(val);
                switchTab("tab-calc");
            }
        });
        $("btnHistoryClear").addEventListener("click", function () {
            tapFeedback();
            historyList = [];
            try { localStorage.removeItem(STORAGE_HISTORY); } catch (ignored) {}
            renderHistory();
            showToast("History cleared");
        });

        // Bottom options
        $("btnTheme").addEventListener("click", function () {
            tapFeedback();
            $("themeError").textContent = "";
            openModal("themeModal");
        });

        $("btnHaptic").addEventListener("click", function () {
            hapticEnabled = !hapticEnabled;
            try { localStorage.setItem(STORAGE_HAPTIC, hapticEnabled ? "1" : "0"); } catch (ignored) {}
            if (window.AndroidCalculator && window.AndroidCalculator.setHapticEnabled) {
                window.AndroidCalculator.setHapticEnabled(hapticEnabled);
            }
            refreshHapticUi();
            if (hapticEnabled) tapFeedback();
            showToast(hapticEnabled ? "Haptic feedback on" : "Haptic feedback off");
        });

        $("btnAbout").addEventListener("click", function () {
            tapFeedback();
            updateSupportDisplay();
            openModal("aboutModal");
        });

        // Theme modal
        $("themeHex").addEventListener("input", function () {
            var h = validHex(this.value);
            if (h) {
                $("themePreview").style.backgroundColor = h;
                $("themeError").textContent = "";
            }
        });

        $("btnThemeReset").addEventListener("click", function () {
            tapFeedback();
            applyTheme(DEFAULT_THEME, true);
            $("themeError").textContent = "";
            closeModal("themeModal");
            showToast("Default theme restored");
        });

        $("btnThemeApply").addEventListener("click", function () {
            tapFeedback();
            var h = validHex($("themeHex").value);
            if (!h) {
                $("themeError").textContent = "Enter a valid 6-digit HEX code like #FF7847.";
                return;
            }
            applyTheme(h, true);
            $("themeError").textContent = "";
            closeModal("themeModal");
            showToast("Theme updated to " + h);
        });

        // About & Support modal
        $("selectCryptoCoin").addEventListener("change", updateSupportDisplay);
        $("btnCopyCryptoAddress").addEventListener("click", function () {
            tapFeedback();
            var addr = $("cryptoAddressDisplay").textContent;
            copyToClipboard(addr, "Address copied");
        });
        $("btnVisitRepo").addEventListener("click", function () {
            tapFeedback();
            if (window.AndroidCalculator && window.AndroidCalculator.openRepository) {
                window.AndroidCalculator.openRepository();
            }
        });

        // Modal close buttons & backdrop click
        var closeBtns = document.querySelectorAll("[data-close]");
        for (var k = 0; k < closeBtns.length; k++) {
            closeBtns[k].addEventListener("click", function () {
                tapFeedback();
                closeModal(this.getAttribute("data-close"));
            });
        }
        var overlays = document.querySelectorAll(".modal-overlay");
        for (var m = 0; m < overlays.length; m++) {
            overlays[m].addEventListener("click", function (e) {
                if (e.target === this) closeModal(this.id);
            });
        }
    }

    window.nativeReady = function (themeColor, haptic) {
        if (themeColor) applyTheme(themeColor, false);
        if (typeof haptic === "boolean") {
            hapticEnabled = haptic;
            refreshHapticUi();
        }
    };

    function init() {
        var savedTheme = DEFAULT_THEME;
        try {
            savedTheme = localStorage.getItem(STORAGE_THEME) || DEFAULT_THEME;
            var savedMem = parseFloat(localStorage.getItem(STORAGE_MEMORY) || "0");
            if (!isNaN(savedMem)) memoryValue = savedMem;
            var savedAngle = localStorage.getItem(STORAGE_ANGLE);
            if (savedAngle === "DEG" || savedAngle === "RAD") angleMode = savedAngle;
            var savedHaptic = localStorage.getItem(STORAGE_HAPTIC);
            if (savedHaptic === "0") hapticEnabled = false;
        } catch (ignored) {}

        if (window.AndroidCalculator) {
            try {
                if (window.AndroidCalculator.getThemeColor) {
                    savedTheme = window.AndroidCalculator.getThemeColor() || savedTheme;
                }
                if (window.AndroidCalculator.getHapticEnabled) {
                    hapticEnabled = !!window.AndroidCalculator.getHapticEnabled();
                }
            } catch (ignored) {}
        }

        applyTheme(savedTheme, false);
        refreshHapticUi();
        loadHistory();
        populateConverterUnits();
        refreshSciLabels();
        bindEvents();
        updateCalculatorView();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
