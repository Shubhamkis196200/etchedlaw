import { useState } from 'react'
import ToolLayout from '../components/ToolLayout'

const glossary = [
  { term: 'Affidavit', def: 'A written statement confirmed by oath or affirmation, for use as evidence in court.' },
  { term: 'Affirmative Defense', def: 'A defense that introduces new facts or arguments to avoid liability, such as self-defense or statute of limitations.' },
  { term: 'Arbitration', def: 'A form of alternative dispute resolution where a neutral third party makes a binding decision.' },
  { term: 'At-Will Employment', def: 'Employment relationship where either party can terminate the relationship at any time without cause.' },
  { term: 'Breach of Contract', def: 'Failure to perform any term of a contract without a legitimate legal excuse.' },
  { term: 'Brief', def: 'A written legal document used in legal proceedings that summarizes the facts and legal arguments.' },
  { term: 'Burden of Proof', def: 'The obligation to present evidence to support one\'s claim or defense.' },
  { term: 'Cease and Desist', def: 'A legal order to stop a particular action immediately.' },
  { term: 'Class Action', def: 'A lawsuit filed by one or more plaintiffs on behalf of a larger group with similar claims.' },
  { term: 'Contingency Fee', def: 'Payment to a lawyer only if the case is won, typically a percentage of the recovery.' },
  { term: 'Damages', def: 'Monetary compensation awarded to a person who has suffered loss or injury.' },
  { term: 'Defendant', def: 'The party being sued or accused in a lawsuit or criminal prosecution.' },
  { term: 'Deposition', def: 'Oral testimony given under oath outside of court, recorded for later use in trial.' },
  { term: 'Discovery', def: 'Pre-trial phase where parties exchange information and evidence relevant to the case.' },
  { term: 'Due Process', def: 'The constitutional guarantee that legal proceedings will be fair and follow established rules.' },
  { term: 'Easement', def: 'A right to use someone else\'s property for a specific purpose (e.g., driveway access).' },
  { term: 'Eminent Domain', def: 'The power of the government to take private property for public use with compensation.' },
  { term: 'Estoppel', def: 'A legal principle preventing someone from asserting a claim inconsistent with their prior actions.' },
  { term: 'Executor', def: 'A person appointed to carry out the terms of a will and manage the deceased\'s estate.' },
  { term: 'Fiduciary', def: 'A person with a legal duty to act in the best interests of another party.' },
  { term: 'Force Majeure', def: 'An unforeseeable event (act of God) that prevents fulfillment of a contract.' },
  { term: 'Garnishment', def: 'A legal process to collect a debt by taking money from wages or bank accounts.' },
  { term: 'Good Faith', def: 'Honesty and fairness in conducting transactions or fulfilling obligations.' },
  { term: 'Habeas Corpus', def: 'A writ requiring a person in custody to be brought before a court to determine lawfulness of detention.' },
  { term: 'Indemnify', def: 'To compensate or protect someone against loss, damage, or legal liability.' },
  { term: 'Injunction', def: 'A court order requiring a party to do or refrain from doing a specific act.' },
  { term: 'Intellectual Property', def: 'Creations of the mind: inventions, literary works, designs, symbols, names, and images.' },
  { term: 'Joint and Several Liability', def: 'Multiple defendants can each be held liable for the entire judgment.' },
  { term: 'Jurisdiction', def: 'The authority of a court to hear a case and make legal decisions.' },
  { term: 'Lien', def: 'A legal claim on property as security for a debt or obligation.' },
  { term: 'Litigation', def: 'The process of taking legal action through the court system.' },
  { term: 'Malpractice', def: 'Professional negligence by a lawyer, doctor, or other professional causing harm to a client.' },
  { term: 'Mediation', def: 'A form of dispute resolution where a neutral third party helps parties reach agreement.' },
  { term: 'Motion', def: 'A formal request made to a judge for an order or ruling.' },
  { term: 'Negligence', def: 'Failure to exercise reasonable care, resulting in damage or injury to another.' },
  { term: 'Non-Disclosure Agreement (NDA)', def: 'A contract requiring parties to keep certain information confidential.' },
  { term: 'Notary Public', def: 'An official authorized to witness signatures, administer oaths, and certify documents.' },
  { term: 'Plaintiff', def: 'The party who initiates a lawsuit by filing a complaint.' },
  { term: 'Power of Attorney', def: 'A legal document giving someone authority to act on your behalf.' },
  { term: 'Precedent', def: 'A prior court decision that establishes a principle for future similar cases.' },
  { term: 'Pro Bono', def: 'Legal work done for free, especially for those who cannot afford it (Latin: "for the public good").' },
  { term: 'Probate', def: 'The legal process of administering a deceased person\'s estate and distributing assets.' },
  { term: 'Promissory Note', def: 'A written promise to pay a specific sum of money at a certain time.' },
  { term: 'Prosecutor', def: 'A lawyer who represents the government in criminal cases.' },
  { term: 'Punitive Damages', def: 'Damages awarded to punish the defendant and deter future misconduct, beyond compensation.' },
  { term: 'Quid Pro Quo', def: 'Something given in exchange for something else (Latin: "this for that").' },
  { term: 'Retainer', def: 'An advance fee paid to secure legal services.' },
  { term: 'Settlement', def: 'An agreement resolving a legal dispute without going to trial.' },
  { term: 'Statute', def: 'A written law passed by a legislative body.' },
  { term: 'Statute of Limitations', def: 'Time limit for filing a lawsuit after an event occurs.' },
  { term: 'Subpoena', def: 'A legal document ordering someone to testify in court or produce documents.' },
  { term: 'Summons', def: 'A document informing a defendant of a lawsuit and requiring a response.' },
  { term: 'Tort', def: 'A civil wrong causing harm or loss, leading to legal liability (e.g., negligence, defamation).' },
  { term: 'Trademark', def: 'A symbol, word, or phrase legally registered to represent a company or product.' },
  { term: 'Trust', def: 'A legal arrangement where a trustee holds property for the benefit of beneficiaries.' },
  { term: 'Venue', def: 'The geographic location where a case is tried.' },
  { term: 'Verdict', def: 'The formal decision or finding of a jury or judge.' },
  { term: 'Waiver', def: 'The voluntary relinquishment of a known right or claim.' },
  { term: 'Warranty', def: 'A guarantee about the quality or condition of a product or service.' },
  { term: 'Will', def: 'A legal document directing how a person\'s assets should be distributed after death.' },
  { term: 'Witness', def: 'A person who testifies under oath about facts they observed.' },
  { term: 'Writ', def: 'A formal written court order directing a person to perform or refrain from an act.' },
].sort((a, b) => a.term.localeCompare(b.term))

export default function GlossaryPage() {
  const [search, setSearch] = useState('')
  const filtered = search.length > 0 
    ? glossary.filter(g => g.term.toLowerCase().includes(search.toLowerCase()) || g.def.toLowerCase().includes(search.toLowerCase()))
    : glossary

  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
  const [activeLetter, setActiveLetter] = useState('')

  const byLetter = activeLetter 
    ? filtered.filter(g => g.term[0].toUpperCase() === activeLetter)
    : filtered

  return (
    <ToolLayout title="Legal Terminology Glossary" description="Searchable glossary of 60+ essential legal terms with plain-English definitions.">
      <div className="space-y-6">
        <div className="flex gap-4 items-center">
          <input 
            type="text" 
            placeholder="Search terms or definitions..." 
            value={search} 
            onChange={e => { setSearch(e.target.value); setActiveLetter('') }}
            className="input-field flex-1"
          />
          {search && <button onClick={() => setSearch('')} className="btn-secondary py-2 px-4">Clear</button>}
        </div>

        <div className="flex flex-wrap gap-2">
          {letters.map(l => {
            const hasTerms = glossary.some(g => g.term[0].toUpperCase() === l)
            return hasTerms ? (
              <button 
                key={l} 
                onClick={() => setActiveLetter(activeLetter === l ? '' : l)}
                className={`w-9 h-9 rounded-lg font-bold transition-colors ${activeLetter === l ? 'bg-gold text-white' : 'bg-white border-2 border-navy/20 text-navy hover:border-gold'}`}
              >
                {l}
              </button>
            ) : (
              <div key={l} className="w-9 h-9 rounded-lg bg-gray-100 text-gray-400 flex items-center justify-center font-bold">{l}</div>
            )
          })}
          {activeLetter && <button onClick={() => setActiveLetter('')} className="btn-secondary py-2 px-4 text-sm">Show All</button>}
        </div>

        <div className="text-sm text-gray-600 mb-4">
          Showing {byLetter.length} of {glossary.length} terms
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {byLetter.map(g => (
            <div key={g.term} className="card">
              <h3 className="font-bold text-navy font-heading text-lg">{g.term}</h3>
              <p className="text-gray-700 text-sm mt-1">{g.def}</p>
            </div>
          ))}
        </div>

        {byLetter.length === 0 && (
          <div className="card text-center py-12 text-gray-500">
            <p>No terms found matching "{search}"</p>
          </div>
        )}
      </div>
    </ToolLayout>
  )
}
