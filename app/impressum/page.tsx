
import Link from 'next/link'

export default function Impressum() {
    return(
        <div className="relative w-screen flex gap-8 py-8 flex-col justify-top font-sans bg-white dark:bg-black xl:px-20">
            <Link 
            className="retro-pointer border border-hotBlue flex h-8 w-full items-center justify-center gap-2 px-2 text-hotBlue transition-colors hover:text-white hover:bg-hotBlue md:w-fit"
            href="/"
            >
            {`<< Back to main Page`}
          </Link>

        <h1 className="md:text-5xl font-pixel font-semibold text-hotBlue dark:text-hotBlue md:@md:text-7xl">Impressum</h1>


        <h2 className="font-semibold">Angaben gem § 5 TMG</h2>
        <p>Alexander Keil<br />
        Friedrichstr. 232 <br />
        10969 Berlin</p>

        <h2 className="font-semibold">Kontakt</h2>
        <p>Telefon: +49 1573 8720018<br/>
        E-Mail: alexander-r-keil@web.de</p>

        <p>Quelle: <a href="https://www.e-recht24.de">e-recht24.de</a></p>

        <h2 className="font-semibold">Disclaimer</h2>
        <h3>1§ Warnhinweis zu Inhalten</h3>
        <p>Die kostenlosen und frei zugänglichen Inhalte dieser Webseite wurden mit größtmöglicher Sorgfalt erstellt. Der Anbieter dieser Webseite übernimmt jedoch keine Gewähr für die Richtigkeit und Aktualität der bereitgestellten kostenlosen und frei zugänglichen journalistischen Ratgeber und Nachrichten. Namentlich gekennzeichnete Beiträge geben die Meinung des jeweiligen Autors und nicht immer die Meinung des Anbieters wieder. Allein durch den Aufruf der kostenlosen und frei zugänglichen Inhalte kommt keinerlei Vertragsverhältnis zwischen dem Nutzer und dem Anbieter zustande, insoweit fehlt es am Rechtsbindungswillen des Anbieters.</p>

        <h3>2§ Externe Links</h3>
        <p>Diese Website enthält Verknüpfungen zu Websites Dritter. Diese Websites unterliegen der Haftung der jeweiligen Betreiber. Der Anbieter hat bei der erstmaligen Verknüpfung der externen Links die fremden Inhalte daraufhin überprüft, ob etwaige Rechtsverstöße bestehen. Zu dem Zeitpunkt waren keine Rechtsverstöße ersichtlich. Der Anbieter hat keinerlei Einfluss auf die aktuelle und zukünftige Gestaltung und auf die Inhalte der verknüpften Seiten. Das Setzen von externen Links bedeutet nicht, dass sich der Anbieter die hinter dem Verweis oder Link liegenden Inhalte zu Eigen macht. Eine ständige Kontrolle der externen Links ist für den Anbieter ohne konkrete Hinweise auf Rechtsverstöße nicht zumutbar. Bei Kenntnis von Rechtsverstößen werden jedoch derartige externe Links unverzüglich gelöscht.</p>
    
        <h3>3§ Urheber- und Leistungsschutzrechte</h3>
        <p>Die auf dieser Website veröffentlichten Inhalte unterliegen dem deutschen Urheber- und Leistungsschutzrecht. Jede vom deutschen Urheber- und Leistungsschutzrecht nicht zugelassene Verwertung bedarf der vorherigen schriftlichen Zustimmung des Anbieters oder jeweiligen Rechteinhabers. Dies gilt insbesondere für Vervielfältigung, Bearbeitung, Übersetzung, Einspeicherung, Verarbeitung bzw. Wiedergabe von Inhalten in Datenbanken oder anderen elektronischen Medien und Systemen. Inhalte und Rechte Dritter sind dabei als solche gekennzeichnet. Die unerlaubte Vervielfältigung oder Weitergabe einzelner Inhalte oder kompletter Seiten ist nicht gestattet und strafbar. Lediglich die Herstellung von Kopien und Downloads für den persönlichen, privaten und nicht kommerziellen Gebrauch ist erlaubt.

          Die Darstellung dieser Website in fremden Frames ist nur mit schriftlicher Erlaubnis zulässig.</p>
    
        <h3>4§ Besondere Nutzungsbedingungen</h3>
        <p>Soweit besondere Bedingungen für einzelne Nutzungen dieser Website von den vorgenannten Nummern 1. bis 4. abweichen, wird an entsprechender Stelle ausdrücklich darauf hingewiesen. In diesem Falle gelten im jeweiligen Einzelfall die besonderen Nutzungsbedingungen.</p>

        
        <p >Quelle: Juraforum.de</p>

        </div>
    )
}