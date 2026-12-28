import { Truck, RotateCcw, ShieldCheck, Headphones } from "lucide-react"
import { useTranslation } from "react-i18next"
import './TrustBar.css'

export default function TrustBar() {

    const { t } = useTranslation();

    const items = [
        {
            icon: Truck,
            title: t('mainPage.trustbarShippingTitle'),
            desc: t('mainPage.trustbarShippingDesc'),
        },
        {
            icon: RotateCcw,
            title: t('mainPage.trustbarShippingTitle'),
            desc: t('mainPage.trustbarReturnDesc'),
        },
        {
            icon: ShieldCheck,
            title: t('mainPage.trustbarShippingTitle'),
            desc: t('mainPage.trustbarPaymentDesc'),
        },
        {
            icon: Headphones,
            title: t('mainPage.trustbarShippingTitle'),
            desc: t('mainPage.trustbarSupportDesc'),
        },
    ];
    
  return (
    <section className="trust-section" aria-label="Trust bar">
        <div className="trust-container">
            <div className="trust-grid">
                {items.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                        <div key={idx} className="trust-item">
                            <div className="trust-icon-box" aria-hidden="true">
                                <Icon size={22} strokeWidth={1.8} />
                            </div>
                            <div className="trust-text">
                                <h3>{item.title}</h3>
                                <p>{item.desc}</p>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    </section>
  )
}
