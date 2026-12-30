import { isSiteLocale, type LegalLocale, type Locale } from './locales';

// Cookie policy text, one entry per language. The English entry is the reference: change all languages together.
export interface CookiePolicy {
  title: string;
  description: string;
  html: string;
}

/** Languages without their own cookie policy page get the English one. */
export const getCookiePolicyPath = (locale: LegalLocale) =>
  locale === 'en' || !isSiteLocale(locale) ? '/cookies/' : `/cookies/${locale}/`;

const email = '<a href="mailto:athomelabs.studio@gmail.com">athomelabs.studio@gmail.com</a>';
const who = 'CommunicateIT Agnieszka Twardosz, os. Piastów 5/41, 31-623 Kraków';
const settings = (label: string) =>
  `<button type="button" class="cookie-settings-link" data-cc="show-preferencesModal">${label}</button>`;

export const cookiePolicy: Record<Locale, CookiePolicy> = {
  en: {
    title: 'Cookie policy',
    description: 'What athomelabs.eu stores in your browser, and why.',
    html: `
<p>Last updated: 27 December 2026</p>
<p>This page covers the website athomelabs.eu, including the Breakup Reset and By Heart pages. Our apps have their own privacy policies. The controller is ${who}, Poland, NIP 9512512357. Contact: ${email}.</p>
<h2>Your choice</h2>
<p>Analytics and advertising tools are off until you accept them. You can change your mind at any time: ${settings('Cookie settings')}. Withdrawing consent does not affect what happened before.</p>
<h2>Necessary</h2>
<p><code>cc_cookie</code> remembers your choice, the date you made it and a random ID, for about six months. If you reject analytics, PostHog also notes that refusal in your browser storage (<code>__ph_opt_in_out_*</code>), so it keeps respecting it.</p>
<p>The By Heart sign-up form uses Cloudflare Turnstile to block bots. It loads only when you select the form, and reads technical data from your browser for that check.</p>
<h2>Without your consent: counting visits</h2>
<p>PostHog (servers in the EU) counts page views, clicks and page loading speed without cookies. To tell visitors apart it computes a scrambled code on its servers from technical data such as your IP address and browser. We rely on our legitimate interest in knowing how the site is used (Article 6(1)(f) GDPR). PostHog keeps visit data for one year and visit recordings for one month.</p>
<h2>With your consent: analytics</h2>
<ul>
<li>PostHog: cookies and browser storage whose names start with <code>ph_</code>, to recognise repeat visits and record them.</li>
<li>Google Tag Manager, and the Google analytics tools loaded through it: cookies such as <code>_ga</code>.</li>
</ul>
<h2>With your consent: advertising</h2>
<ul>
<li>Meta Pixel (Meta Platforms Ireland): cookies such as <code>_fbp</code>.</li>
<li>TikTok Pixel (TikTok Technology Limited): cookies such as <code>_ttp</code>.</li>
<li>Google advertising tools loaded through Google Tag Manager: cookies such as <code>_gcl_au</code>.</li>
</ul>
<p>The legal basis for analytics and advertising cookies is your consent (Article 6(1)(a) GDPR).</p>
<h2>Transfers and your rights</h2>
<p>Google, Meta, TikTok and Cloudflare may process data outside the European Economic Area under the safeguards described in their own privacy policies. You can ask us for access to your data, correction, deletion or restriction, and you can object to processing based on legitimate interest. You can also complain to the President of the Personal Data Protection Office (UODO) in Poland.</p>`,
  },
  pl: {
    title: 'Polityka cookie',
    description: 'Co athomelabs.eu zapisuje w Twojej przeglądarce i po co.',
    html: `
<p>Ostatnia aktualizacja: 27 grudnia 2026 r.</p>
<p>Ta strona dotyczy witryny athomelabs.eu, w tym stron Breakup Reset i By Heart. Nasze aplikacje mają własne polityki prywatności. Administratorem jest ${who}, NIP 9512512357. Kontakt: ${email}.</p>
<h2>Twój wybór</h2>
<p>Narzędzia analityczne i reklamowe są wyłączone, dopóki ich nie zaakceptujesz. Możesz w każdej chwili zmienić zdanie: ${settings('Ustawienia cookie')}. Wycofanie zgody nie wpływa na to, co działo się wcześniej.</p>
<h2>Niezbędne</h2>
<p><code>cc_cookie</code> przez około sześć miesięcy zapamiętuje Twój wybór, datę jego dokonania i losowy identyfikator. Jeśli odrzucisz analitykę, PostHog zapisuje tę odmowę w pamięci przeglądarki (<code>__ph_opt_in_out_*</code>), aby nadal ją respektować.</p>
<p>Formularz zapisu By Heart korzysta z Cloudflare Turnstile, aby blokować boty. Wczytuje się dopiero, gdy wybierzesz formularz, i na potrzeby tego sprawdzenia odczytuje dane techniczne z Twojej przeglądarki.</p>
<h2>Bez Twojej zgody: liczenie odwiedzin</h2>
<p>PostHog (serwery w UE) liczy odsłony stron, kliknięcia i szybkość ładowania bez plików cookie. Aby odróżnić odwiedzających, wylicza na swoich serwerach zaszyfrowany kod z danych technicznych, takich jak adres IP i przeglądarka. Opieramy się na naszym prawnie uzasadnionym interesie, jakim jest wiedza o tym, jak używana jest strona (art. 6 ust. 1 lit. f RODO). PostHog przechowuje dane o wizytach przez rok, a nagrania wizyt przez miesiąc.</p>
<h2>Za Twoją zgodą: analityka</h2>
<ul>
<li>PostHog: pliki cookie i dane w pamięci przeglądarki o nazwach zaczynających się od <code>ph_</code>, aby rozpoznawać kolejne wizyty i je nagrywać.</li>
<li>Google Tag Manager i wczytywane przez niego narzędzia analityczne Google: pliki cookie takie jak <code>_ga</code>.</li>
</ul>
<h2>Za Twoją zgodą: reklama</h2>
<ul>
<li>Meta Pixel (Meta Platforms Ireland): pliki cookie takie jak <code>_fbp</code>.</li>
<li>TikTok Pixel (TikTok Technology Limited): pliki cookie takie jak <code>_ttp</code>.</li>
<li>Narzędzia reklamowe Google wczytywane przez Google Tag Manager: pliki cookie takie jak <code>_gcl_au</code>.</li>
</ul>
<p>Podstawą prawną analitycznych i reklamowych plików cookie jest Twoja zgoda (art. 6 ust. 1 lit. a RODO).</p>
<h2>Przekazywanie danych i Twoje prawa</h2>
<p>Google, Meta, TikTok i Cloudflare mogą przetwarzać dane poza Europejskim Obszarem Gospodarczym z zabezpieczeniami opisanymi w ich politykach prywatności. Możesz żądać od nas dostępu do danych, ich sprostowania, usunięcia lub ograniczenia przetwarzania oraz sprzeciwić się przetwarzaniu opartemu na prawnie uzasadnionym interesie. Możesz też złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych (UODO).</p>`,
  },
  de: {
    title: 'Cookie-Richtlinie',
    description: 'Was athomelabs.eu in deinem Browser speichert und warum.',
    html: `
<p>Letzte Aktualisierung: 27. Dezember 2026</p>
<p>Diese Seite gilt für die Website athomelabs.eu einschließlich der Seiten von Breakup Reset und By Heart. Unsere Apps haben eigene Datenschutzerklärungen. Verantwortlich ist ${who}, Polen, NIP 9512512357. Kontakt: ${email}.</p>
<h2>Deine Wahl</h2>
<p>Analyse- und Werbewerkzeuge sind ausgeschaltet, bis du zustimmst. Du kannst deine Meinung jederzeit ändern: ${settings('Cookie-Einstellungen')}. Ein Widerruf berührt nicht, was vorher geschehen ist.</p>
<h2>Notwendig</h2>
<p><code>cc_cookie</code> speichert etwa sechs Monate lang deine Auswahl, das Datum und eine zufällige ID. Wenn du die Analyse ablehnst, vermerkt PostHog diese Ablehnung zusätzlich im Speicher deines Browsers (<code>__ph_opt_in_out_*</code>), um sie weiter zu beachten.</p>
<p>Das Anmeldeformular von By Heart nutzt Cloudflare Turnstile, um Bots abzuwehren. Es wird erst geladen, wenn du das Formular auswählst, und liest für diese Prüfung technische Daten aus deinem Browser.</p>
<h2>Ohne deine Einwilligung: Besuche zählen</h2>
<p>PostHog (Server in der EU) erfasst Seitenaufrufe, Klicks und Ladezeiten ohne Cookies. Um Besucher zu unterscheiden, berechnet es auf seinen Servern aus technischen Daten wie IP-Adresse und Browser einen verschlüsselten Code. Wir stützen uns auf unser berechtigtes Interesse zu wissen, wie die Website genutzt wird (Art. 6 Abs. 1 lit. f DSGVO). PostHog speichert Besuchsdaten ein Jahr und Aufzeichnungen von Besuchen einen Monat lang.</p>
<h2>Mit deiner Einwilligung: Analyse</h2>
<ul>
<li>PostHog: Cookies und Browserspeicher mit Namen, die mit <code>ph_</code> beginnen, um wiederkehrende Besuche zu erkennen und aufzuzeichnen.</li>
<li>Google Tag Manager und die darüber geladenen Analysewerkzeuge von Google: Cookies wie <code>_ga</code>.</li>
</ul>
<h2>Mit deiner Einwilligung: Werbung</h2>
<ul>
<li>Meta Pixel (Meta Platforms Ireland): Cookies wie <code>_fbp</code>.</li>
<li>TikTok Pixel (TikTok Technology Limited): Cookies wie <code>_ttp</code>.</li>
<li>Über den Google Tag Manager geladene Werbewerkzeuge von Google: Cookies wie <code>_gcl_au</code>.</li>
</ul>
<p>Rechtsgrundlage für Analyse- und Werbe-Cookies ist deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO).</p>
<h2>Übermittlungen und deine Rechte</h2>
<p>Google, Meta, TikTok und Cloudflare können Daten außerhalb des Europäischen Wirtschaftsraums verarbeiten, mit den Garantien, die in ihren Datenschutzerklärungen beschrieben sind. Du kannst von uns Auskunft, Berichtigung, Löschung oder Einschränkung verlangen und der Verarbeitung auf Grundlage berechtigter Interessen widersprechen. Du kannst dich auch beim Präsidenten des polnischen Datenschutzamtes (UODO) beschweren.</p>`,
  },
  es: {
    title: 'Política de cookies',
    description: 'Qué guarda athomelabs.eu en tu navegador y por qué.',
    html: `
<p>Última actualización: 27 de diciembre de 2026</p>
<p>Esta página se aplica al sitio web athomelabs.eu, incluidas las páginas de Breakup Reset y By Heart. Nuestras aplicaciones tienen sus propias políticas de privacidad. El responsable es ${who}, Polonia, NIP 9512512357. Contacto: ${email}.</p>
<h2>Tu elección</h2>
<p>Las herramientas de analítica y publicidad están desactivadas hasta que las aceptes. Puedes cambiar de opinión en cualquier momento: ${settings('Ajustes de cookies')}. Retirar el consentimiento no afecta a lo ocurrido antes.</p>
<h2>Necesarias</h2>
<p><code>cc_cookie</code> recuerda durante unos seis meses tu elección, la fecha y un identificador aleatorio. Si rechazas la analítica, PostHog también anota ese rechazo en el almacenamiento del navegador (<code>__ph_opt_in_out_*</code>) para seguir respetándolo.</p>
<p>El formulario de registro de By Heart usa Cloudflare Turnstile para bloquear bots. Solo se carga cuando seleccionas el formulario y lee datos técnicos de tu navegador para esa comprobación.</p>
<h2>Sin tu consentimiento: contar visitas</h2>
<p>PostHog (servidores en la UE) registra las páginas vistas, los clics y la velocidad de carga sin cookies. Para distinguir a los visitantes, calcula en sus servidores un código cifrado a partir de datos técnicos como tu dirección IP y tu navegador. Nos basamos en nuestro interés legítimo en saber cómo se usa el sitio (artículo 6.1.f del RGPD). PostHog conserva los datos de las visitas durante un año y las grabaciones durante un mes.</p>
<h2>Con tu consentimiento: analítica</h2>
<ul>
<li>PostHog: cookies y datos en el navegador cuyos nombres empiezan por <code>ph_</code>, para reconocer visitas repetidas y grabarlas.</li>
<li>Google Tag Manager y las herramientas de analítica de Google cargadas a través de él: cookies como <code>_ga</code>.</li>
</ul>
<h2>Con tu consentimiento: publicidad</h2>
<ul>
<li>Meta Pixel (Meta Platforms Ireland): cookies como <code>_fbp</code>.</li>
<li>TikTok Pixel (TikTok Technology Limited): cookies como <code>_ttp</code>.</li>
<li>Herramientas publicitarias de Google cargadas a través de Google Tag Manager: cookies como <code>_gcl_au</code>.</li>
</ul>
<p>La base jurídica de las cookies de analítica y publicidad es tu consentimiento (artículo 6.1.a del RGPD).</p>
<h2>Transferencias y tus derechos</h2>
<p>Google, Meta, TikTok y Cloudflare pueden tratar datos fuera del Espacio Económico Europeo con las garantías descritas en sus políticas de privacidad. Puedes pedirnos el acceso, la rectificación, la supresión o la limitación de tus datos, y oponerte al tratamiento basado en el interés legítimo. También puedes reclamar ante el Presidente de la Oficina de Protección de Datos de Polonia (UODO).</p>`,
  },
  fr: {
    title: 'Politique de cookies',
    description: 'Ce que athomelabs.eu enregistre dans votre navigateur, et pourquoi.',
    html: `
<p>Dernière mise à jour : 27 décembre 2026</p>
<p>Cette page concerne le site athomelabs.eu, y compris les pages Breakup Reset et By Heart. Nos applications ont leurs propres politiques de confidentialité. Le responsable du traitement est ${who}, Pologne, NIP 9512512357. Contact : ${email}.</p>
<h2>Votre choix</h2>
<p>Les outils de mesure d’audience et de publicité sont désactivés tant que vous ne les acceptez pas. Vous pouvez changer d’avis à tout moment : ${settings('Paramètres des cookies')}. Le retrait du consentement ne remet pas en cause ce qui a eu lieu avant.</p>
<h2>Nécessaires</h2>
<p><code>cc_cookie</code> mémorise pendant environ six mois votre choix, sa date et un identifiant aléatoire. Si vous refusez la mesure d’audience, PostHog note aussi ce refus dans le stockage de votre navigateur (<code>__ph_opt_in_out_*</code>) pour continuer à le respecter.</p>
<p>Le formulaire d’inscription de By Heart utilise Cloudflare Turnstile pour bloquer les robots. Il ne se charge que lorsque vous sélectionnez le formulaire et lit des données techniques de votre navigateur pour cette vérification.</p>
<h2>Sans votre consentement : compter les visites</h2>
<p>PostHog (serveurs dans l’UE) compte les pages vues, les clics et la vitesse de chargement sans cookies. Pour distinguer les visiteurs, il calcule sur ses serveurs un code chiffré à partir de données techniques comme votre adresse IP et votre navigateur. Nous nous fondons sur notre intérêt légitime à savoir comment le site est utilisé (article 6, paragraphe 1, point f, du RGPD). PostHog conserve les données de visite pendant un an et les enregistrements de visite pendant un mois.</p>
<h2>Avec votre consentement : mesure d’audience</h2>
<ul>
<li>PostHog : cookies et données du navigateur dont le nom commence par <code>ph_</code>, pour reconnaître les visites répétées et les enregistrer.</li>
<li>Google Tag Manager et les outils de mesure de Google chargés par son intermédiaire : cookies tels que <code>_ga</code>.</li>
</ul>
<h2>Avec votre consentement : publicité</h2>
<ul>
<li>Meta Pixel (Meta Platforms Ireland) : cookies tels que <code>_fbp</code>.</li>
<li>TikTok Pixel (TikTok Technology Limited) : cookies tels que <code>_ttp</code>.</li>
<li>Outils publicitaires de Google chargés par Google Tag Manager : cookies tels que <code>_gcl_au</code>.</li>
</ul>
<p>La base légale des cookies de mesure d’audience et de publicité est votre consentement (article 6, paragraphe 1, point a, du RGPD).</p>
<h2>Transferts et vos droits</h2>
<p>Google, Meta, TikTok et Cloudflare peuvent traiter des données hors de l’Espace économique européen avec les garanties décrites dans leurs politiques de confidentialité. Vous pouvez nous demander l’accès à vos données, leur rectification, leur effacement ou la limitation du traitement, et vous opposer au traitement fondé sur l’intérêt légitime. Vous pouvez aussi saisir le président de l’Office polonais de protection des données (UODO).</p>`,
  },
  pt: {
    title: 'Política de cookies',
    description: 'O que o athomelabs.eu guarda no teu navegador e porquê.',
    html: `
<p>Última atualização: 27 de dezembro de 2026</p>
<p>Esta página aplica-se ao site athomelabs.eu, incluindo as páginas Breakup Reset e By Heart. As nossas aplicações têm as suas próprias políticas de privacidade. O responsável pelo tratamento é ${who}, Polónia, NIP 9512512357. Contacto: ${email}.</p>
<h2>A tua escolha</h2>
<p>As ferramentas de análise e publicidade estão desligadas até as aceitares. Podes mudar de ideias a qualquer momento: ${settings('Definições de cookies')}. Retirar o consentimento não afeta o que aconteceu antes.</p>
<h2>Necessários</h2>
<p>O <code>cc_cookie</code> guarda durante cerca de seis meses a tua escolha, a data e um identificador aleatório. Se rejeitares a análise, o PostHog também regista essa recusa no armazenamento do navegador (<code>__ph_opt_in_out_*</code>) para continuar a respeitá-la.</p>
<p>O formulário de inscrição do By Heart usa o Cloudflare Turnstile para bloquear bots. Só é carregado quando selecionas o formulário e lê dados técnicos do teu navegador para essa verificação.</p>
<h2>Sem o teu consentimento: contar visitas</h2>
<p>O PostHog (servidores na UE) regista visualizações de páginas, cliques e velocidade de carregamento sem cookies. Para distinguir os visitantes, calcula nos seus servidores um código cifrado a partir de dados técnicos como o teu endereço IP e o navegador. Baseamo-nos no nosso interesse legítimo em saber como o site é usado (artigo 6.º, n.º 1, alínea f), do RGPD). O PostHog guarda os dados das visitas durante um ano e as gravações durante um mês.</p>
<h2>Com o teu consentimento: análise</h2>
<ul>
<li>PostHog: cookies e dados no navegador cujos nomes começam por <code>ph_</code>, para reconhecer visitas repetidas e gravá-las.</li>
<li>Google Tag Manager e as ferramentas de análise da Google carregadas através dele: cookies como <code>_ga</code>.</li>
</ul>
<h2>Com o teu consentimento: publicidade</h2>
<ul>
<li>Meta Pixel (Meta Platforms Ireland): cookies como <code>_fbp</code>.</li>
<li>TikTok Pixel (TikTok Technology Limited): cookies como <code>_ttp</code>.</li>
<li>Ferramentas de publicidade da Google carregadas através do Google Tag Manager: cookies como <code>_gcl_au</code>.</li>
</ul>
<p>O fundamento jurídico dos cookies de análise e publicidade é o teu consentimento (artigo 6.º, n.º 1, alínea a), do RGPD).</p>
<h2>Transferências e os teus direitos</h2>
<p>A Google, a Meta, o TikTok e a Cloudflare podem tratar dados fora do Espaço Económico Europeu com as garantias descritas nas suas políticas de privacidade. Podes pedir-nos o acesso, a retificação, o apagamento ou a limitação dos teus dados, e opor-te ao tratamento baseado no interesse legítimo. Também podes reclamar junto do Presidente do organismo polaco de proteção de dados (UODO).</p>`,
  },
  ro: {
    title: 'Politica de cookie-uri',
    description: 'Ce salvează athomelabs.eu în browserul tău și de ce.',
    html: `
<p>Ultima actualizare: 27 decembrie 2026</p>
<p>Această pagină se referă la site-ul athomelabs.eu, inclusiv la paginile Breakup Reset și By Heart. Aplicațiile noastre au propriile politici de confidențialitate. Operatorul datelor este ${who}, Polonia, NIP 9512512357. Contact: ${email}.</p>
<h2>Alegerea ta</h2>
<p>Instrumentele de analiză și de publicitate sunt oprite până când le accepți. Te poți răzgândi oricând: ${settings('Setări cookie')}. Retragerea consimțământului nu afectează ce s-a întâmplat înainte.</p>
<h2>Necesare</h2>
<p><code>cc_cookie</code> ține minte aproximativ șase luni alegerea ta, data la care ai făcut-o și un identificator aleatoriu. Dacă respingi analiza, PostHog notează acest refuz și în stocarea browserului (<code>__ph_opt_in_out_*</code>), ca să îl respecte în continuare.</p>
<p>Formularul de înscriere By Heart folosește Cloudflare Turnstile pentru a bloca roboții. Se încarcă numai când selectezi formularul și citește date tehnice din browser pentru această verificare.</p>
<h2>Fără consimțământul tău: numărarea vizitelor</h2>
<p>PostHog (servere în UE) numără vizualizările de pagină, clicurile și viteza de încărcare, fără cookie-uri. Ca să deosebească vizitatorii, calculează pe serverele sale un cod criptic din date tehnice precum adresa IP și browserul. Ne bazăm pe interesul nostru legitim de a ști cum este folosit site-ul (art. 6 alin. (1) lit. (f) RGPD). PostHog păstrează datele despre vizite un an și înregistrările vizitelor o lună.</p>
<h2>Cu consimțământul tău: analiză</h2>
<ul>
<li>PostHog: cookie-uri și date în browser ale căror nume încep cu <code>ph_</code>, pentru a recunoaște vizitele repetate și a le înregistra.</li>
<li>Google Tag Manager și instrumentele de analiză Google încărcate prin el: cookie-uri precum <code>_ga</code>.</li>
</ul>
<h2>Cu consimțământul tău: publicitate</h2>
<ul>
<li>Meta Pixel (Meta Platforms Ireland): cookie-uri precum <code>_fbp</code>.</li>
<li>TikTok Pixel (TikTok Technology Limited): cookie-uri precum <code>_ttp</code>.</li>
<li>Instrumentele de publicitate Google încărcate prin Google Tag Manager: cookie-uri precum <code>_gcl_au</code>.</li>
</ul>
<p>Temeiul juridic pentru cookie-urile de analiză și de publicitate este consimțământul tău (art. 6 alin. (1) lit. (a) RGPD).</p>
<h2>Transferuri și drepturile tale</h2>
<p>Google, Meta, TikTok și Cloudflare pot prelucra date în afara Spațiului Economic European, cu garanțiile descrise în propriile politici de confidențialitate. Ne poți cere acces la datele tale, rectificarea, ștergerea sau restricționarea lor și te poți opune prelucrării bazate pe interes legitim. Poți depune și o plângere la președintele Oficiului pentru Protecția Datelor cu Caracter Personal (UODO) din Polonia.</p>`,
  },
  nl: {
    title: 'Cookiebeleid',
    description: 'Wat athomelabs.eu in je browser opslaat, en waarom.',
    html: `
<p>Laatst bijgewerkt op 27 december 2026</p>
<p>Deze pagina gaat over de website athomelabs.eu, inclusief de pagina’s van Breakup Reset en By Heart. Onze apps hebben hun eigen privacybeleid. De verwerkingsverantwoordelijke is ${who}, Polen, NIP 9512512357. Contact: ${email}.</p>
<h2>Jouw keuze</h2>
<p>Analyse- en advertentietools staan uit totdat je ze accepteert. Je kunt op elk moment van gedachten veranderen: ${settings('Cookie-instellingen')}. Het intrekken van je toestemming heeft geen invloed op wat daarvoor is gebeurd.</p>
<h2>Noodzakelijk</h2>
<p><code>cc_cookie</code> onthoudt ongeveer zes maanden je keuze, de datum waarop je die maakte en een willekeurige ID. Als je analyse weigert, noteert PostHog die weigering ook in de opslag van je browser (<code>__ph_opt_in_out_*</code>), zodat die gerespecteerd blijft.</p>
<p>Het aanmeldformulier van By Heart gebruikt Cloudflare Turnstile om bots te blokkeren. Het wordt pas geladen als je het formulier selecteert en leest voor die controle technische gegevens uit je browser.</p>
<h2>Zonder je toestemming: bezoeken tellen</h2>
<p>PostHog (servers in de EU) telt paginaweergaven, klikken en de laadsnelheid van pagina’s zonder cookies. Om bezoekers uit elkaar te houden, berekent het op zijn servers een versleutelde code uit technische gegevens zoals je IP-adres en browser. We baseren ons op ons gerechtvaardigd belang om te weten hoe de site wordt gebruikt (art. 6, lid 1, punt f), AVG). PostHog bewaart bezoekgegevens een jaar en opnames van bezoeken een maand.</p>
<h2>Met je toestemming: analyse</h2>
<ul>
<li>PostHog: cookies en browseropslag waarvan de naam begint met <code>ph_</code>, om herhaalbezoeken te herkennen en op te nemen.</li>
<li>Google Tag Manager en de analysetools van Google die daarmee worden geladen: cookies zoals <code>_ga</code>.</li>
</ul>
<h2>Met je toestemming: advertenties</h2>
<ul>
<li>Meta Pixel (Meta Platforms Ireland): cookies zoals <code>_fbp</code>.</li>
<li>TikTok Pixel (TikTok Technology Limited): cookies zoals <code>_ttp</code>.</li>
<li>Advertentietools van Google die via Google Tag Manager worden geladen: cookies zoals <code>_gcl_au</code>.</li>
</ul>
<p>De rechtsgrond voor analyse- en advertentiecookies is je toestemming (art. 6, lid 1, punt a), AVG).</p>
<h2>Doorgifte en je rechten</h2>
<p>Google, Meta, TikTok en Cloudflare kunnen gegevens buiten de Europese Economische Ruimte verwerken, met de waarborgen die in hun eigen privacybeleid staan. Je kunt ons vragen om inzage in je gegevens, verbetering, verwijdering of beperking, en je kunt bezwaar maken tegen verwerking op grond van gerechtvaardigd belang. Je kunt ook een klacht indienen bij de voorzitter van de Poolse autoriteit voor gegevensbescherming (UODO).</p>`,
  },
  it: {
    title: 'Informativa sui cookie',
    description: 'Cosa salva athomelabs.eu nel tuo browser, e perché.',
    html: `
<p>Ultimo aggiornamento: 27 dicembre 2026</p>
<p>Questa pagina riguarda il sito athomelabs.eu, comprese le pagine di Breakup Reset e By Heart. Le nostre app hanno proprie informative sulla privacy. Il titolare del trattamento è ${who}, Polonia, NIP 9512512357. Contatto: ${email}.</p>
<h2>La tua scelta</h2>
<p>Gli strumenti di analisi e pubblicità restano disattivati finché non li accetti. Puoi cambiare idea in qualsiasi momento: ${settings('Impostazioni cookie')}. La revoca del consenso non riguarda ciò che è avvenuto prima.</p>
<h2>Necessari</h2>
<p><code>cc_cookie</code> ricorda per circa sei mesi la tua scelta, la data in cui l’hai fatta e un ID casuale. Se rifiuti l’analisi, PostHog annota il rifiuto anche nella memoria del browser (<code>__ph_opt_in_out_*</code>), così continua a rispettarlo.</p>
<p>Il modulo di iscrizione di By Heart usa Cloudflare Turnstile per bloccare i bot. Si carica solo quando selezioni il modulo e legge dati tecnici dal tuo browser per quel controllo.</p>
<h2>Senza il tuo consenso: il conteggio delle visite</h2>
<p>PostHog (server nell’UE) conta le pagine viste, i clic e la velocità di caricamento senza cookie. Per distinguere chi visita il sito calcola sui propri server un codice cifrato a partire da dati tecnici come l’indirizzo IP e il browser. Ci basiamo sul nostro legittimo interesse a sapere come viene usato il sito (art. 6, paragrafo 1, lettera f), GDPR). PostHog conserva i dati delle visite per un anno e le registrazioni delle visite per un mese.</p>
<h2>Con il tuo consenso: analisi</h2>
<ul>
<li>PostHog: cookie e memoria del browser i cui nomi iniziano con <code>ph_</code>, per riconoscere le visite ripetute e registrarle.</li>
<li>Google Tag Manager e gli strumenti di analisi di Google caricati tramite esso: cookie come <code>_ga</code>.</li>
</ul>
<h2>Con il tuo consenso: pubblicità</h2>
<ul>
<li>Meta Pixel (Meta Platforms Ireland): cookie come <code>_fbp</code>.</li>
<li>TikTok Pixel (TikTok Technology Limited): cookie come <code>_ttp</code>.</li>
<li>Strumenti pubblicitari di Google caricati tramite Google Tag Manager: cookie come <code>_gcl_au</code>.</li>
</ul>
<p>La base giuridica dei cookie di analisi e pubblicità è il tuo consenso (art. 6, paragrafo 1, lettera a), GDPR).</p>
<h2>Trasferimenti e i tuoi diritti</h2>
<p>Google, Meta, TikTok e Cloudflare possono trattare dati al di fuori dello Spazio economico europeo con le garanzie descritte nelle rispettive informative sulla privacy. Puoi chiederci l’accesso ai tuoi dati, la rettifica, la cancellazione o la limitazione, e puoi opporti al trattamento basato sul legittimo interesse. Puoi anche presentare reclamo al presidente dell’Ufficio polacco per la protezione dei dati personali (UODO).</p>`,
  },
  ko: {
    title: '쿠키 정책',
    description: 'athomelabs.eu가 브라우저에 저장하는 정보와 그 이유입니다.',
    html: `
<p>최종 업데이트: 2026년 12월 27일</p>
<p>이 페이지는 Breakup Reset과 By Heart 페이지를 포함한 웹사이트 athomelabs.eu에 적용됩니다. 당사의 앱에는 별도의 개인정보 처리방침이 있습니다. 개인정보처리자는 ${who}, 폴란드, NIP 9512512357입니다. 연락처: ${email}.</p>
<h2>선택권</h2>
<p>분석 도구와 광고 도구는 동의하기 전까지 꺼져 있습니다. 언제든지 선택을 바꿀 수 있습니다: ${settings('쿠키 설정')}. 동의를 철회해도 이전에 이루어진 처리에는 영향이 없습니다.</p>
<h2>필수</h2>
<p><code>cc_cookie</code>는 선택 내용, 선택한 날짜, 임의의 ID를 약 6개월 동안 기억합니다. 분석을 거부하면 PostHog는 거부 사실을 계속 지키기 위해 브라우저 저장소(<code>__ph_opt_in_out_*</code>)에도 이를 기록합니다.</p>
<p>By Heart 신청 양식은 봇을 차단하기 위해 Cloudflare Turnstile을 사용합니다. 양식을 선택할 때에만 불러오며, 확인을 위해 브라우저의 기술 정보를 읽습니다.</p>
<h2>동의 없이 이루어지는 처리: 방문 수 집계</h2>
<p>PostHog(EU 내 서버)는 쿠키 없이 페이지 조회, 클릭, 페이지 로딩 속도를 집계합니다. 방문자를 구분하기 위해 IP 주소와 브라우저 같은 기술 정보로 서버에서 암호화된 코드를 계산합니다. 당사는 사이트가 어떻게 이용되는지 파악하려는 정당한 이익(GDPR 제6조 제1항 (f)호)에 근거합니다. PostHog는 방문 데이터를 1년, 방문 녹화를 1개월 동안 보관합니다.</p>
<h2>동의하는 경우: 분석</h2>
<ul>
<li>PostHog: 이름이 <code>ph_</code>로 시작하는 쿠키와 브라우저 저장소. 재방문을 알아보고 방문을 녹화합니다.</li>
<li>Google Tag Manager와 이를 통해 불러오는 Google 분석 도구: <code>_ga</code> 등의 쿠키.</li>
</ul>
<h2>동의하는 경우: 광고</h2>
<ul>
<li>Meta Pixel (Meta Platforms Ireland): <code>_fbp</code> 등의 쿠키.</li>
<li>TikTok Pixel (TikTok Technology Limited): <code>_ttp</code> 등의 쿠키.</li>
<li>Google Tag Manager를 통해 불러오는 Google 광고 도구: <code>_gcl_au</code> 등의 쿠키.</li>
</ul>
<p>분석 쿠키와 광고 쿠키의 법적 근거는 이용자의 동의(GDPR 제6조 제1항 (a)호)입니다.</p>
<h2>국외 이전과 이용자의 권리</h2>
<p>Google, Meta, TikTok, Cloudflare는 각자의 개인정보 처리방침에 설명된 보호 조치에 따라 유럽경제지역 밖에서 데이터를 처리할 수 있습니다. 이용자는 당사에 데이터의 열람, 정정, 삭제, 처리 제한을 요청할 수 있고, 정당한 이익에 근거한 처리에 반대할 수 있습니다. 폴란드 개인정보보호청(UODO) 청장에게 민원을 제기할 수도 있습니다.</p>`,
  },
};
