sequenceDiagram
    actor Visitor
    participant DOM as index.html (View)
    participant App as app.js (Controller)
    participant Store as sessionStorage
    participant Dict as translations.js (KZ/RU/EN)

    Visitor->>DOM: Loads portfolio URL over HTTPS
    DOM->>App: DOMContentLoaded event
    App->>Store: getItem("preferredLang")
    Store-->>App: lang ("en" if unset)
    App->>Dict: getBundle(lang)
    Dict-->>App: Localized strings, metadata & alt text
    App->>DOM: Set html[lang], document.title & [data-i18n] nodes

    Visitor->>DOM: Clicks "KZ" or "RU" language button
    DOM->>App: switchLanguage(newLang)
    App->>Store: setItem("preferredLang", newLang)
    App->>Dict: getBundle(newLang)
    Dict-->>App: Kazakh or Russian dictionary
    App->>DOM: Update [data-i18n], [data-i18n-alt], html[lang] & active form errors
    DOM-->>Visitor: Renders complete translated UI without page reload

    Visitor->>DOM: Submits contact form (name, email, message)
    DOM->>App: validateAndPreview(formData)
    alt Missing fields or invalid email format
        App->>Dict: getErrors(currentLang)
        Dict-->>App: Localized validation messages
        App->>DOM: Render error alert via textContent (XSS-safe)
    else Valid input
        App->>Dict: getConfirmation(currentLang)
        Dict-->>App: Localized confirmation preview
        App->>DOM: Render preview banner via textContent & reset form
    end