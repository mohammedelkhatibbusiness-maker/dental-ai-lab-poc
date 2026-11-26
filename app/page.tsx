import Link from "next/link";
import { listPatients } from "@/lib/patients/repository";

const navigation = [
  ["⌂", "Tableau de bord", "/", true],
  ["♙", "Patients", "/patients", false],
  ["▤", "Consultations", "/consultations", false],
  ["✦", "Assistant IA", "/assistant", false],
  ["⌁", "Tests IA", "/laboratoire", false],
] as const;

export default function DashboardPage() {
  const patients = listPatients();
  const upcoming = [
    { time: "09:30", name: "Salma El Amrani", type: "Contrôle — résultats radiographie", tone: "bg-teal-50 text-teal-600" },
    { time: "11:00", name: "Adam Lahlou", type: "Suivi orthodontique", tone: "bg-ocean-50 text-ocean-700" },
    { time: "14:15", name: "Kenza Sbai", type: "Contrôle de couronne", tone: "bg-amber-50 text-amber-700" },
  ];
  return (
    <div className="min-h-screen md:flex">
      <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white p-5 md:flex md:flex-col">
        <Link href="/" className="mb-10 flex items-center gap-3 px-2">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-teal-500 text-xl text-white">✚</span>
          <span><strong className="block text-sm">Dental AI Lab</strong><small className="text-xs text-muted">Cabinet dentaire</small></span>
        </Link>
        <nav className="space-y-1">
          {navigation.map(([icon, label, href, active]) => <Link key={href} href={href} className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm ${active ? "bg-teal-50 font-semibold text-teal-600" : "text-slate-600 hover:bg-slate-50"}`}><span className="w-5 text-center">{icon}</span>{label}{label === "Tests IA" && <span className="ml-auto h-2 w-2 rounded-full bg-teal-500" />}</Link>)}
        </nav>
        <div className="mt-auto rounded-2xl bg-slate-50 p-4"><div className="mb-2 flex items-center gap-2 text-xs font-semibold"><span className="h-2 w-2 rounded-full bg-amber-400" />IA locale · à configurer</div><p className="text-xs leading-5 text-muted">Connectez Ollama pour tester un modèle sur cet appareil.</p><Link href="/laboratoire" className="mt-3 inline-block text-xs font-semibold text-teal-600">Configurer l’IA →</Link></div>
      </aside>
      <main className="min-w-0 flex-1 p-4 sm:p-7 lg:p-10">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div><p className="mb-1 text-sm text-muted">Mercredi 26 novembre 2026</p><h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Bonjour, Docteur <span aria-hidden="true">☀️</span></h1><p className="mt-2 text-sm text-muted">Voici le résumé de votre cabinet aujourd’hui.</p></div>
          <div className="flex items-center gap-3"><span className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600"><span className="mr-2 inline-block h-2 w-2 rounded-full bg-amber-400" />Mode démo</span><Link href="/consultations/nouvelle" className="rounded-xl bg-teal-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-teal-700">＋ Nouvelle consultation</Link></div>
        </header>
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[["Patients actifs", String(patients.length), "Dossiers fictifs", "♙"], ["Rendez-vous du jour", "4", "1 consultation terminée", "▦"], ["Suivis à effectuer", "3", "Selon les dossiers", "↗"], ["Séances manquées", "1", "À reprogrammer", "◷"]].map(([label, value, note, icon]) => <article key={label} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card"><div className="flex items-start justify-between"><span className="text-sm text-muted">{label}</span><span className="grid h-9 w-9 place-items-center rounded-xl bg-teal-50 text-teal-600">{icon}</span></div><p className="mt-4 text-3xl font-bold">{value}</p><p className="mt-1 text-xs text-muted">{note}</p></article>)}
        </section>
        <div className="mt-7 grid gap-6 xl:grid-cols-[1.4fr_1fr]">
          <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card sm:p-6"><div className="mb-5 flex items-center justify-between"><div><h2 className="font-bold">Prochains rendez-vous</h2><p className="mt-1 text-xs text-muted">Planning de démonstration</p></div><Link href="/consultations" className="text-xs font-semibold text-teal-600">Voir tout →</Link></div><div className="space-y-3">{upcoming.map(item => <article key={item.name} className="flex items-center gap-4 rounded-xl border border-slate-100 p-3"><time className="w-12 text-sm font-semibold">{item.time}</time><span className="h-9 w-px bg-slate-200"/><div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{item.name}</p><p className="mt-1 truncate text-xs text-muted">{item.type}</p></div><span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${item.tone}`}>Planifié</span></article>)}</div></section>
          <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card sm:p-6"><div className="mb-5 flex items-center justify-between"><div><h2 className="font-bold">Suivis à venir</h2><p className="mt-1 text-xs text-muted">Actions déjà notées au dossier</p></div><span className="rounded-full bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-600">3 suivis</span></div><div className="space-y-4">{[{name:"Salma El Amrani",desc:"Après résultats radiographie",date:"30 nov."},{name:"Adam Lahlou",desc:"Séance orthodontique",date:"27 nov."},{name:"Youssef Benali",desc:"Contrôle documenté",date:"20 mai"}].map((item,i)=><div key={item.name} className="flex items-center gap-3"><span className={`grid h-9 w-9 place-items-center rounded-full text-xs font-bold ${i===0?"bg-teal-50 text-teal-700":"bg-slate-100 text-slate-600"}`}>{item.name.split(" ").map(n=>n[0]).join("")}</span><div className="min-w-0 flex-1"><p className="text-sm font-semibold">{item.name}</p><p className="truncate text-xs text-muted">{item.desc}</p></div><span className="text-xs text-muted">{item.date}</span></div>)}</div><div className="mt-5 border-t border-slate-100 pt-4"><Link href="/patients" className="text-xs font-semibold text-teal-600">Consulter les dossiers →</Link></div></section>
        </div>
        <footer className="mt-8 rounded-xl border border-blue-100 bg-blue-50/70 px-4 py-3 text-xs leading-5 text-blue-900"><strong>Prototype local :</strong> les dossiers présentés sont entièrement fictifs. L’IA, lorsqu’elle sera activée, produira des brouillons à vérifier par le praticien. Cette application n’est pas un dispositif médical.</footer>
      </main>
    </div>
  );
}
