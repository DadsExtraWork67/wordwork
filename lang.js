/* Word Work grammar and word meanings. Uses the same lesson format as math:
   each skill has a short lesson and a problem maker. */
(function () {
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[R(0, a.length - 1)];
  const sh = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const Q = (q, a, wrong, why, hint) => ({ q, a: String(a), type: 'choice', choices: sh([String(a)].concat(wrong.map(String))), steps: [].concat(why), hint });
  const bank = (items, make) => () => make(pick(items));

  const CAPS = [
    ['My friend Leo lives in Chicago.', ['my friend Leo lives in Chicago.', 'My friend leo lives in chicago.', 'My Friend Leo Lives In Chicago.'], 'Capitalize the first word, the name Leo and the city Chicago.'],
    ['We went to the zoo on Saturday.', ['We went to the zoo on saturday.', 'we went to the Zoo on Saturday.', 'We Went to the zoo on Saturday.'], 'Days of the week start with a capital letter.'],
    ['Aunt Rosa and I baked bread in March.', ['Aunt Rosa and i baked bread in March.', 'aunt Rosa and I baked bread in march.', 'Aunt rosa and I baked Bread in March.'], 'The word I is always a capital. Names and months are too.'],
    ['Our class read a book about Egypt.', ['Our class read a book about egypt.', 'our Class read a book about Egypt.', 'Our class read a Book about Egypt.'], 'Countries start with a capital letter. Ordinary nouns like class and book do not.'],
    ['Did Dr. Patel call on Monday?', ['Did dr. Patel call on Monday?', 'did Dr. Patel call on monday?', 'Did Dr. patel Call on Monday?'], 'Titles such as Dr. are capitalized with a name.'],
    ['Lake Michigan is cold in April.', ['Lake michigan is cold in April.', 'lake Michigan is cold in april.', 'Lake Michigan is Cold in April.'], 'Both words in the name of a lake get capitals. Months do too.'],
    ['My dog Biscuit loves the park.', ['My dog biscuit loves the park.', 'My Dog Biscuit loves the Park.', 'my dog Biscuit loves the park.'], 'A pet\'s name is a proper noun. Dog and park are common nouns.'],
    ['Sam and I saw the Chicago River.', ['Sam and i saw the Chicago River.', 'Sam and I saw the chicago river.', 'sam and I saw the Chicago river.'], 'Capitalize names of people and places, and the word I.'],
    ['Thanksgiving is in November.', ['Thanksgiving is in november.', 'thanksgiving is in November.', 'Thanksgiving Is In November.'], 'Holidays and months start with capital letters.'],
    ['Have you read Charlotte\'s Web?', ['Have you read charlotte\'s web?', 'have you read Charlotte\'s Web?', 'Have You Read Charlotte\'s Web?'], 'The main words in a book title are capitalized.'],
    ['Mr. Kim teaches math and Spanish.', ['Mr. Kim teaches Math and spanish.', 'mr. Kim teaches math and Spanish.', 'Mr. kim teaches math and Spanish.'], 'Languages are capitalized. School subjects like math are not.'],
    ['On Friday, Grandma flew to Texas.', ['On friday, Grandma flew to Texas.', 'On Friday, grandma flew to texas.', 'on Friday, Grandma flew to Texas.'], 'Grandma is used as a name here, so it gets a capital. So do days and states.'],
    ['Maya asked, "Can I come too?"', ['Maya asked, "can I come too?"', 'maya asked, "Can I come too?"', 'Maya asked, "Can i come too?"'], 'The first word inside quotation marks starts with a capital letter.'],
    ['The Nile River flows through Africa.', ['The nile river flows through Africa.', 'The Nile River flows through africa.', 'the Nile River Flows through Africa.'], 'Names of rivers and continents are proper nouns.'],
  ];
  const ENDS = [
    ['Where did you put my shoes', '?'], ['The bus leaves at eight', '.'], ['Watch out for that puddle', '!'], ['How many pages did you read', '?'],
    ['My sister plays the drums', '.'], ['What a huge pumpkin that is', '!'], ['Can we go to the park after lunch', '?'], ['Plants need water and light', '.'],
    ['I can\'t believe we won', '!'], ['Who left the door open', '?'], ['We ate soup for dinner', '.'], ['Why is the sky blue', '?'],
    ['Please hand me the red marker', '.'], ['That was the best movie ever', '!'], ['Is your brother older than you', '?'], ['The library closes at five', '.'],
  ];
  const NV = [
    ['The puppy chased the ball.', 'chased', 'puppy', ['The', 'ball']], ['My brother paints pictures.', 'paints', 'brother', ['My', 'pictures']], ['Birds build nests in spring.', 'build', 'Birds', ['in', 'spring']],
    ['The chef stirred the soup.', 'stirred', 'chef', ['The', 'soup']], ['Rain soaked the garden.', 'soaked', 'Rain', ['the', 'garden']], ['Our team won the game.', 'won', 'team', ['Our', 'game']],
    ['A frog jumped into the pond.', 'jumped', 'frog', ['into', 'pond']], ['The teacher reads a story.', 'reads', 'teacher', ['The', 'story']], ['Leaves fall from the trees.', 'fall', 'Leaves', ['from', 'trees']],
    ['The baby laughed loudly.', 'laughed', 'baby', ['The', 'loudly']], ['Farmers grow wheat near the river.', 'grow', 'Farmers', ['near', 'river']], ['The clock ticked all night.', 'ticked', 'clock', ['all', 'night']],
    ['My cousin rides a blue bike.', 'rides', 'cousin', ['blue', 'bike']], ['The river carved a deep canyon.', 'carved', 'river', ['deep', 'canyon']],
  ];
  const HOMO = [
    ['The kids left ___ coats on the bus.', 'their', ['there', 'they\'re'], 'Their shows that something belongs to them.'], ['Put the box over ___.', 'there', ['their', 'they\'re'], 'There names a place.'],
    ['___ going to be late for practice.', 'They\'re', ['Their', 'There'], 'They\'re is short for they are.'], ['I want to come ___.', 'too', ['to', 'two'], 'Too means also, or more than enough.'],
    ['We walked ___ the store.', 'to', ['too', 'two'], 'To shows direction.'], ['She has ___ cats.', 'two', ['to', 'too'], 'Two is the number 2.'],
    ['Is this ___ backpack?', 'your', ['you\'re'], 'Your shows that something belongs to you.'], ['___ the fastest runner on the team.', 'You\'re', ['Your'], 'You\'re is short for you are.'],
    ['The dog wagged ___ tail.', 'its', ['it\'s'], 'Its shows that something belongs to it. It has no apostrophe.'], ['___ raining again.', 'It\'s', ['Its'], 'It\'s is short for it is.'],
    ['This soup is ___ hot to eat.', 'too', ['to', 'two'], 'Too can mean more than enough.'], ['___ is a spider on the wall.', 'There', ['Their', 'They\'re'], 'There is points something out.'],
    ['I think ___ ready to start.', 'they\'re', ['their', 'there'], 'They\'re is short for they are.'], ['___ shoes are untied.', 'Your', ['You\'re'], 'Your shows that the shoes belong to you.'],
    ['The team lost ___ first game.', 'its', ['it\'s'], 'Its shows that the game belongs to the team.'], ['I can ___ the music from here.', 'hear', ['here'], 'Hear is what you do with your ears. It has the word ear in it.'],
    ['Come over ___ and sit down.', 'here', ['hear'], 'Here names a place.'], ['Do you ___ the answer?', 'know', ['no'], 'Know means to understand something.'],
  ];
  const SUBJ = [['The dog', 's'], ['My sister', 's'], ['The teacher', 's'], ['A bird', 's'], ['The bus', 's'], ['Our neighbor', 's'], ['The dogs', 'p'], ['My sisters', 'p'], ['The teachers', 'p'], ['Two birds', 'p'], ['The buses', 'p'], ['Our neighbors', 'p'], ['She', 's'], ['They', 'p'], ['He', 's'], ['We', 'p']];
  const VERBS = [['runs', 'run', 'in the yard'], ['sings', 'sing', 'every morning'], ['walks', 'walk', 'to school'], ['likes', 'like', 'apples'], ['plays', 'play', 'outside'], ['reads', 'read', 'at night'], ['is', 'are', 'ready'], ['has', 'have', 'a red hat'], ['was', 'were', 'late yesterday'], ['goes', 'go', 'home early']];
  const SYN = [
    ['enormous', 'huge', ['tiny', 'quick', 'quiet']], ['rapid', 'fast', ['slow', 'loud', 'heavy']], ['ancient', 'very old', ['brand new', 'very tall', 'very far']], ['assist', 'help', ['stop', 'find', 'argue']],
    ['fragile', 'easily broken', ['very strong', 'brightly colored', 'hard to see']], ['weary', 'tired', ['happy', 'hungry', 'brave']], ['purchase', 'buy', ['sell', 'borrow', 'lose']], ['conceal', 'hide', ['show', 'build', 'clean']],
    ['brief', 'short', ['long', 'difficult', 'important']], ['timid', 'shy', ['bold', 'angry', 'funny']], ['observe', 'watch', ['ignore', 'forget', 'carry']], ['difficult', 'hard', ['easy', 'boring', 'strange']],
    ['peculiar', 'strange', ['normal', 'pretty', 'useful']], ['vanish', 'disappear', ['arrive', 'grow', 'shine']], ['courageous', 'brave', ['afraid', 'careless', 'polite']], ['dwelling', 'home', ['journey', 'meal', 'tool']],
    ['abundant', 'plentiful', ['rare', 'empty', 'broken']], ['cautious', 'careful', ['reckless', 'sleepy', 'cheerful']], ['recall', 'remember', ['forget', 'repeat', 'return']], ['demonstrate', 'show', ['hide', 'guess', 'refuse']],
    ['frigid', 'very cold', ['very hot', 'very wet', 'very dark']], ['exhausted', 'worn out', ['wide awake', 'well fed', 'left behind']], ['select', 'choose', ['refuse', 'count', 'open']], ['genuine', 'real', ['fake', 'cheap', 'broken']],
    ['halt', 'stop', ['begin', 'hurry', 'turn']], ['drowsy', 'sleepy', ['alert', 'thirsty', 'grumpy']], ['mend', 'fix', ['break', 'paint', 'trade']], ['annual', 'yearly', ['daily', 'weekly', 'never']],
  ];
  const PRE = [
    ['unhappy', 'not happy', ['very happy', 'happy again', 'happy before']], ['rebuild', 'build again', ['not build', 'build badly', 'build before']], ['preview', 'see before', ['see again', 'not see', 'see badly']],
    ['disagree', 'not agree', ['agree again', 'agree fully', 'agree early']], ['misspell', 'spell wrongly', ['spell again', 'spell before', 'not spell']], ['unlock', 'do the opposite of lock', ['lock again', 'lock tightly', 'lock early']],
    ['reheat', 'heat again', ['not heat', 'heat too much', 'heat before']], ['preheat', 'heat before', ['heat again', 'not heat', 'heat badly']], ['dishonest', 'not honest', ['very honest', 'honest again', 'honest once']],
    ['misplace', 'put in the wrong place', ['put back again', 'put in place early', 'not put anywhere']], ['hopeless', 'without hope', ['full of hope', 'hope again', 'before hope']], ['careful', 'full of care', ['without care', 'care again', 'not care']],
    ['fearless', 'without fear', ['full of fear', 'fear again', 'afraid before']], ['kindness', 'the state of being kind', ['without kindness', 'kind again', 'not kind']], ['quickly', 'in a quick way', ['not quick', 'quick again', 'someone who is quick']],
    ['subway', 'a way under the ground', ['a way above the ground', 'a way again', 'not a way']],
  ];
  const DIALOG = [
    ['"Where are we going?" asked Ben.', ['"Where are we going"? asked Ben.', 'Where are we going? "asked Ben."', '"Where are we going? asked Ben."'], 'The question mark goes inside the quotation marks, around only the words spoken.'],
    ['Mom said, "Dinner is ready."', ['Mom said "Dinner is ready".', 'Mom said, Dinner is ready."', '"Mom said, Dinner is ready."'], 'Put a comma before the quotation, and the period inside the marks.'],
    ['"I found it!" shouted Ava.', ['"I found it"! shouted Ava.', 'I found it! shouted Ava.', '"I found it! shouted Ava."'], 'Quotation marks go around the exact words Ava shouted.'],
    ['Leo asked, "Can I help?"', ['Leo asked "can I help"?', 'Leo asked, "can I help?"', '"Leo asked, Can I help?"'], 'Use a comma before the quotation and start it with a capital letter.'],
    ['"Let\'s go outside," said Nora.', ['"Let\'s go outside", said Nora.', '"Let\'s go outside." said Nora.', 'Let\'s go outside, "said Nora."'], 'When the speaker comes after, the sentence ends with a comma inside the quotation marks.'],
    ['Dad whispered, "The baby is asleep."', ['Dad whispered, "the baby is asleep".', 'Dad whispered "The baby is asleep."', '"Dad whispered," The baby is asleep.'], 'Comma before, capital letter to start, period inside.'],
    ['"That is my seat," said Eli.', ['"That is my seat" said Eli.', 'That is my seat, said Eli.', '"That is my seat, said Eli."'], 'Only the spoken words go inside the marks, and a comma separates them from the speaker.'],
    ['The coach yelled, "Run faster!"', ['The coach yelled, "run faster"!', 'The coach yelled "Run faster!"', '"The coach yelled, Run faster!"'], 'The exclamation mark belongs to the spoken words, so it stays inside.'],
    ['"Is it snowing?" Zoe asked.', ['"Is it snowing"? Zoe asked.', '"Is it snowing?" zoe asked.', 'Is it snowing? "Zoe asked."'], 'The question mark stays inside the quotation marks.'],
    ['"Who took my pencil?" asked Ivy.', ['"Who took my pencil"? asked Ivy.', 'Who took my pencil? asked Ivy.', '"Who took my pencil? asked Ivy."'], 'The question mark is part of what Ivy said, so it goes inside the marks.'],
    ['Max said, "We should leave now."', ['Max said, "we should leave now".', 'Max said "We should leave now."', '"Max said, We should leave now."'], 'Comma before the quotation, capital to start it, period inside.'],
    ['"Stop right there!" yelled the guard.', ['"Stop right there"! yelled the guard.', 'Stop right there! "yelled the guard."', '"Stop right there! yelled the guard."'], 'Only the shouted words go inside the quotation marks.'],
    ['Grandpa laughed and said, "Seeds are never in a hurry."', ['Grandpa laughed and said "Seeds are never in a hurry".', 'Grandpa laughed and said, seeds are never in a hurry."', '"Grandpa laughed and said," Seeds are never in a hurry.'], 'A comma comes before the spoken words, and the period stays inside.'],
    ['Sam said, "I like this book."', ['Sam said, "I like this book".', 'Sam said, I like this book.', 'Sam said "i like this book."'], 'The period goes inside the closing quotation mark.'],
  ];
  const LISTS = [['apples', 'pears', 'grapes'], ['a pencil', 'an eraser', 'a ruler'], ['red', 'green', 'blue'], ['soccer', 'baseball', 'tennis'], ['milk', 'eggs', 'bread'], ['Maya', 'Leo', 'Sam'], ['cats', 'dogs', 'rabbits'], ['hats', 'gloves', 'boots'], ['Monday', 'Wednesday', 'Friday'], ['flour', 'sugar', 'butter']];
  const STARTS = ['We packed', 'I like', 'She bought', 'The store sells', 'Please bring', 'He drew', 'They found', 'Our class needs'];

  const units = [
    { n: 1, title: 'Sentences and punctuation', skills: [
      { id: 'la-1a', t: 'Capital letters', learn: ['A sentence always starts with a capital letter.', 'Proper nouns also get capitals. These are the names of people, pets, places, days, months, holidays and languages.', 'The word I is always a capital letter. Ordinary nouns like dog, city and school are not capitalized.'],
        gen: bank(CAPS, ([a, w, why]) => Q('Which sentence uses capital letters correctly?', a, w, [why, 'Correct: ' + a], 'Check the first word, every name, and the word I.')) },
      { id: 'la-1b', t: 'End punctuation', learn: ['Every sentence ends with a mark.', 'A statement tells something and ends with a period. A question asks something and ends with a question mark.', 'An exclamation shows strong feeling and ends with an exclamation mark.'],
        gen: bank(ENDS, ([s, m]) => Q('Which mark belongs at the end?\n' + s + ' __', m, ['.', '?', '!'].filter(x => x !== m), [m === '?' ? 'It asks something, so it is a question.' : m === '!' ? 'It shows strong feeling, so it is an exclamation.' : 'It tells something, so it is a statement.', s + m], 'Is it asking, telling, or showing strong feeling?')) },
      { id: 'la-1c', t: 'Commas in a list', learn: ['Use commas to separate three or more things in a list.', 'Put a comma after each item except the last one. The word and goes before the last item.', 'I packed socks, shoes, and a hat.'],
        gen() { const l = pick(LISTS), st = pick(STARTS), a = `${st} ${l[0]}, ${l[1]}, and ${l[2]}.`; return Q('Which sentence uses commas correctly?', a, [`${st} ${l[0]} ${l[1]} and ${l[2]}.`, `${st}, ${l[0]}, ${l[1]}, and, ${l[2]}.`, `${st} ${l[0]}, ${l[1]} and, ${l[2]}.`], ['Put a comma after each item except the last.', 'Correct: ' + a], 'Find the three things in the list. Each one but the last needs a comma after it.'); } },
      { id: 'la-1d', t: 'Punctuating speech', learn: ['Quotation marks go around the exact words someone says.', 'A comma separates the speaker from the words spoken: Mom said, "Dinner is ready."', 'The end mark of the spoken words goes inside the quotation marks.'],
        gen: bank(DIALOG, ([a, w, why]) => Q('Which sentence is punctuated correctly?', a, w, [why, 'Correct: ' + a], 'Find the exact words that were spoken. The marks go around only those words.')) },
    ] },
    { n: 2, title: 'How words work in a sentence', skills: [
      { id: 'la-2a', t: 'Nouns and verbs', learn: ['A noun names a person, place, thing or animal: sister, park, ball, frog.', 'A verb tells what someone or something does: runs, paints, jumped.', 'To find the verb, ask: what is happening? To find the noun, ask: who or what is doing it?'],
        gen: bank(NV, ([s, v, n, o]) => R(0, 1) ? Q('Which word is the verb?\n' + s, v, [n].concat(o), ['The verb tells the action.', `"${v}" is what happens in the sentence.`], 'Which word tells what is happening?') : Q('Which word tells who or what does the action?\n' + s, n, [v].concat(o), ['The noun names who or what.', `"${n}" does the action.`], 'Who or what is doing something in the sentence?')) },
      { id: 'la-2b', t: 'Making subjects and verbs agree', learn: ['The verb has to match who is doing the action.', 'When one person or thing does it, the verb usually ends in s: The dog runs.', 'When more than one does it, the verb has no s: The dogs run.'],
        gen() { const [sub, num] = pick(SUBJ), [vs, vp, rest] = pick(VERBS), a = num === 's' ? vs : vp, w = num === 's' ? vp : vs; return Q(`Which word fits?\n${sub} ___ ${rest}.`, a, [w], [num === 's' ? `"${sub}" is one, so the verb is ${vs}.` : `"${sub}" is more than one, so the verb is ${vp}.`, `${sub} ${a} ${rest}.`], 'Is the subject one or more than one?'); } },
      { id: 'la-2c', t: 'Words that sound alike', learn: ['Some words sound the same but have different spellings and meanings.', 'Their means belonging to them. There names a place. They\'re is short for they are.', 'If you can say "they are", "you are" or "it is" in the sentence, use the word with the apostrophe.'],
        gen: bank(HOMO, ([s, a, w, why]) => Q('Which word fits?\n' + s, a, w, [why, s.replace('___', a)], 'Try each word. If you can swap in the two-word form, like "they are", use the apostrophe.')) },
    ] },
    { n: 3, title: 'Word meanings', skills: [
      { id: 'la-3a', t: 'Synonyms', learn: ['Synonyms are words that mean the same or almost the same thing.', 'Huge and enormous are synonyms. So are quick and rapid.', 'To check a synonym, swap it into a sentence. The meaning should stay the same.'],
        gen: bank(SYN, ([w, a, o]) => Q(`Which word or phrase means almost the same as "${w}"?`, a, o, [`"${w}" means ${a}.`], 'Try each choice in a sentence in place of the word.')) },
      { id: 'la-3b', t: 'Prefixes and suffixes', learn: ['A prefix is added to the start of a word. Un- and dis- mean not. Re- means again. Pre- means before. Mis- means wrongly.', 'A suffix is added to the end. -ful means full of. -less means without. -ness names a state. -ly tells how.', 'To work out a long word, find the base word and then add the meaning of each part.'],
        gen: bank(PRE, ([w, a, o]) => Q(`What does "${w}" mean?`, a, o, ['Find the base word and the part added to it.', `"${w}" means ${a}.`], 'Split the word into its base and the part added at the start or end.')) },
    ] },
  ];
  units.forEach(u => { u.subj = 'lang'; u.grade = 0; });
  if (typeof window !== 'undefined') { window.WW_MATH = window.WW_MATH || { units: [] }; units.forEach(u => window.WW_MATH.units.push(u)); }
  if (typeof module !== 'undefined') module.exports = { units };
})();
