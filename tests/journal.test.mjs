import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const source = readFileSync(new URL('../1d20-roll20-bridge.user.js', import.meta.url), 'utf8');
const names = ['journalDamageType','journalTypedDamage','journalDamageEvent','journalTargetDamage','journalEvaluatedTerms','journalRerollRecalculate','journalRerollPlan','journalDiceMinimum','linkedJournalRerollChanges','journalModifierValue','journalTotalChain','journalDiceModifierBounds','journalDiceModifierResult'];
// Extract exact production declarations, without executing the browser userscript.
function declaration(name) {
  const marker = '    function ' + name + '(';
  const start = source.indexOf(marker);
  assert.ok(start >= 0, 'Missing production function: ' + name);
  const end = source.indexOf('\n    function ', start + marker.length);
  assert.ok(end > start);
  const chunk = source.slice(start, end);
  const close = chunk.lastIndexOf('\n    }');
  // Some declarations close at column zero or are single-line.
  const lines = chunk.split('\n');
  const boundary = lines.findIndex((line, i) => i > 0 && /^(?:    )?}$/.test(line));
  if (lines[0].endsWith('}')) return lines[0];
  assert.ok(boundary > 0, 'Missing closing declaration: ' + name);
  return lines.slice(0, boundary + 1).join('\n');
}
const catalog = source.match(/const DAMAGE_TYPES=\{[^\n]+\};/);
assert.ok(catalog);
const api = runInNewContext(catalog[0] + '\n' + names.map(declaration).join('\n') + '\n({' + names.join(',') + '})');
const {journalTargetDamage:target,journalTypedDamage:typed,journalModifierValue:op,journalTotalChain:chain,journalRerollPlan:plan,journalDiceMinimum:minimum,linkedJournalRerollChanges:linked,journalDiceModifierBounds:bounds,journalDiceModifierResult:extra,journalDamageEvent:event,journalDamageType:type,journalEvaluatedTerms:terms}=api;
const die=(value,sides,dropped=false)=>({value,sides,dropped});
const part=(event,type,amount)=>({event,type,amount});
const step=(mode,operand)=>({name:mode,mode,operand});
const json=x=>JSON.parse(JSON.stringify(x));
test('type and event labels from weapon chat',()=>{assert.equal(type('Урон · Огонь 2'),'fire');assert.equal(event('Урон · Огонь 2'),2);assert.equal(event('Урон 3.2 · бонус · Огонь'),3);assert.equal(type('Урон 3.2 · бонус · Огонь'),'fire');});
test('same type grouped before resistance',()=>assert.equal(typed([part(1,'fire',7),part(1,'fire',5)],{fire:'resist'}).total,6));
test('separate events round independently',()=>assert.equal(target([part(1,'fire',7),part(2,'fire',9)],{defenses:{fire:'resist'}}).total,7));
test('unassigned pending event does not block target',()=>assert.equal(target([part(1,'fire',15),part(2,'fire',NaN)],{events:{2:{included:false}}}).total,15));
test('assigned pending event does block target',()=>assert.equal(target([part(1,'fire',NaN)],{}),null));
test('all events excluded yields zero',()=>assert.equal(target([part(1,'fire',NaN)],{events:{1:{included:false}}}).total,0));
test('save, resistance, reduction order',()=>assert.equal(target([part(1,'fire',29)],{events:{1:{save:'half',reduction:2}},defenses:{fire:'resist'}}).total,5));
test('immune, vulnerable and unknown type',()=>assert.equal(typed([part(1,'fire',8),part(1,'cold',5),part(1,'',3)],{fire:'immune',cold:'vulnerable'}).total,13));
test('negative reduction rejected and damage clamped',()=>{assert.equal(target([part(1,'fire',5)],{events:{1:{reduction:-1}}}),null);assert.equal(target([part(1,'fire',5)],{events:{1:{reduction:10}}}).total,0);});
test('modifier arithmetic and invalid division',()=>{assert.equal(op(21,2,'divide'),10);assert.equal(op(20,0,'divide'),null);assert.equal(op(20,-3,'add'),17);assert.equal(op(7,10,'minimum'),10);assert.equal(op(20,15,'maximum'),15);assert.equal(op(20,12,'set'),12);});
test('ordered total chain and undo',()=>{const a=[step('add',4),step('divide',2),step('add',-3)];assert.equal(chain(25,a).total,11);assert.equal(chain(25,[a[1],a[0],a[2]]).total,13);assert.equal(chain(25,a.slice(0,2)).total,14);});
test('reroll then minimum retains natural die',()=>{const d=[die(1,6),die(5,6)];const p=plan('2d6+4',d,10,[{index:0,value:2}]);const changes=minimum(p,[{index:0,value:2}],[0],3);const next=plan('2d6+4',d,10,changes);assert.equal(next.total,12);assert.equal(next.cells[0].natural,2);assert.equal(next.cells[0].original,1);assert.equal(chain(next.total,[step('add',6),step('divide',2)]).total,9);});
test('advantage and disadvantage recalculate kept die',()=>{assert.equal(plan('2d20kh1+3',[die(2,20,true),die(12,20)],15,[{index:0,value:18}]).total,21);assert.equal(plan('2d20kl1+3',[die(2,20),die(12,20,true)],5,[{index:0,value:18}]).total,15);});
test('invalid and duplicate replacements rejected',()=>{const d=[die(1,6)];assert.equal(plan('1d6',d,1,[{index:0,value:7}]),null);assert.equal(plan('1d6',d,1,[{index:0,value:2},{index:0,value:3}]),null);});
test('linked reroll must match die size',()=>{const p=plan('1d6',[die(1,6)],1,[]);assert.equal(linked(p,[],[0],['1d8'],{0:3}),null);assert.deepEqual(json(linked(p,[],[0],['1d6'],{0:3})),[{index:0,value:3}]);});
test('additional dice bounds and confirmed result',()=>{assert.deepEqual(json(bounds('(2d4+3)-1d6')),[-1,10]);const src={formulas:['1d6'],modifierSource:{resolved:'1d6'}};assert.equal(extra(src,{0:7},10,'add'),null);assert.equal(extra(src,{0:4},10,'add').total,14);});
test('backup dice must agree with original total',()=>{assert.ok(terms('2d6+4',[die(1,6),die(5,6)],10));assert.equal(terms('2d6+4',[die(1,6),die(5,6)],11),null);});
