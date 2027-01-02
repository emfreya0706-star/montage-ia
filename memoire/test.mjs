import assert from 'node:assert/strict'
import {lire,chercher,verifier} from './lire.mjs'
const db=lire(),f=db[0]
assert.ok(db.length>=8)
assert.equal(chercher(db,'preuve ECRAN résultat')[0].id,'preuve-interface')
assert.equal(chercher(db,'improvisation reprise')[0].id,'prise-reprise')
assert.equal(chercher(db,'xzy987').length,0)
assert.throws(()=>verifier([f,f]),/répété/)
assert.throws(()=>verifier([{...f,source:' '}]),/source/)
assert.throws(()=>verifier([{...f,type:'validation'}]),/type/)
assert.throws(()=>verifier([{...f,type:'essai'}]),/preuve/)
assert.throws(()=>verifier([{...f,liens:['absent']}]),/lien/)
assert.throws(()=>verifier([{...f,alternative:''}]),/alternative/)
assert.deepEqual(chercher(db,''),db)
console.log('11 contrôles réussis, '+db.length+' fiches. Aucun jugement artistique.')
