# MnożenieMax: one-digit × two-digit numbers

A design for practising the kind of test Rada brought home from school: a sheet of 100 products from [Sommenmaker.nl](https://www.sommenmaker.nl/), such as 7 × 78 and 5 × 39. It is built; [What changed while building](#what-changed-while-building) lists where the app differs from the plan below, and the [README](../README.md#two-digit-numbers) describes it as it is.

## The sheet

100 products in 20 blocks of 5, each "a × b =" with a line for the answer. The first number runs from 1 to 10 and the second from 1 to 100, both at random: on the sheet each first number comes 5 to 16 times. So the sheet mixes two kinds of sum:

| Kind | Example | On the sheet |
| --- | --- | --- |
| 1 × a number | 1 × 93 | 13 |
| × 10 or × 100 | 10 × 79, 6 × 100 | 11 |
| A table fact (up to 12) | 7 × 8, 6 × 12 | 10 |
| × round tens | 8 × 70 | 6 |
| 2 × a two-digit number | 2 × 69 | 4 |
| 3 to 9 × a two-digit number | 7 × 78, 5 × 39 | 56 |

The first five kinds are rules or facts. Only the last needs a method: split the two-digit number into tens and ones, multiply each, add (7 × 78 = 7 × 70 + 7 × 8 = 490 + 56 = 546). It is more than half of the sheet.

The blocks stand in 5 rows of 4, so 20 sums a row. The class gets 2 minutes a row, 10 minutes in all: 6 seconds a sum on average. A row has about 9 sums of the first five kinds and 11 of the last. At about 3 seconds each for the easy ones, written, that leaves about 90 seconds for 11 two-digit sums: **about 8 seconds each**.

## Rada's result

| Kind | Right | Wrong | Blank | Can't read |
| --- | --- | --- | --- | --- |
| The first five kinds (44 sums) | 42 | 0 | 0 | 2 |
| 3 to 9 × a two-digit number (56) | 12 | 4 | 35 | 5 |

- The rules and the facts are secure. MnożenieMax agrees: every fact of the tables 1 to 10 is mastered (an interval of 21 days or more), answered in about 2 to 3 seconds (median), almost never wrong.
- The 35 blanks are all sums of the last kind. Every row has 4 to 9 of them, spread over its four blocks: in each row she did the easy sums, skipped the hard ones, and the 2 minutes ran out before she came back. She can do them (8 × 92 = 736 is right), but she wrote an answer to 21 of the 56, about 4 a row, where the time asks for 11.
- In all four wrong answers the last digit is right and the tens are wrong: 7 × 15 = 175, 5 × 29 = 125, 5 × 28 = 150, 5 × 95 = 575. The carry from the ones into the tens is lost. Splitting first (5 × 20 = 100, 5 × 9 = 45, 100 + 45) keeps the carry in one plain addition.
- 7 × 25 = 175 is right, though marked with a cross. Her 4 can look like a 9, so 1 × 4 and 3 × 15, also crossed, may be right too.

So the practice she needs is the splitting method, until it takes about 8 seconds; not more table facts.

## The update

Two additions to MnożenieMax:

1. **Two-digit cards**, scheduled with FSRS like the table facts: practice of the method, with the steps shown while it is new.
2. **"Sprawdzian" (Test)**: a sheet of 100 sums made like the school's, timed like it at 2 minutes a row, with a result by kind and a history of scores.

### Two-digit cards

A card is a family of sums: one multiplier with one tens digit, such as 7 × 7_ (7 × 71 to 7 × 79). Each time it comes up, the app draws the ones digit (1 to 9) at random, never the sum shown last. The 1000 sums of the sheet can't each be a card, and nobody needs to remember 7 × 78; what has to stay quick is the method for each multiplier, and the family is the unit of that. Multipliers 2 to 9 and tens digits 1 to 9 make 72 cards.

- **Settings.** A new section "Liczby dwucyfrowe" (Two-digit numbers) with chips for the multipliers 2 to 9, like the tables. All on by default, for everyone (see [What changed while building](#what-changed-while-building)).
- **Queue.** The cards join the table facts in the same queue, the same limit of new cards a day, the same coins and the same day bonus. The next card is never the same family as the last.
- **Progress square.** A second square under the first: rows 2 to 9, columns 1_ to 9_, in the same four colours.

**While a card is new, learning or relearning**, the card shows the steps:

```
7 × 78 = 7 × 70 + 7 × 8
       =  [490]  +  [56]
       =  [546]
```

The child types into each box in turn; the box being filled is outlined. A box is checked as soon as it has as many digits as its answer, or after 3 seconds without typing, as now. A wrong box shows the right number in grey, the child types it, and the next box comes. Any wrong box makes the rating Again; all right is Good (there is no Easy in the learning steps anyway).

**Once the card is a review**, the sum is asked straight, "7 × 78 = ...", with a button "Rozłóż" (Split) under the card that turns it into the steps. After Split the rating is at best Hard, so the card comes back sooner. A wrong answer shows the steps filled in (the worked sum), and the child types the final answer to go on, as after a wrong fact now.

The steps thus fade by themselves: a family is practised with them on its first day, and asked straight once it has passed its learning steps. A lapse brings them back.

**Times.** A two-step sum takes longer than a fact, so these cards have their own times: Easy within 8 seconds, the pace of the test; Hard after 20; and a time limit of 30 seconds (the fact cards keep 4, 10 and the setting). Only the straight question is timed for Easy. A family she answers in 8 seconds is thus spaced out quickly, and one that takes longer keeps coming back.

### Sprawdzian

A button "Sprawdzian" next to "Sklep" in the header of MnożenieMax opens a test like the school sheet.

- **Sums.** 100 in 5 rows of 20, first number 1 to 10 and second 1 to 100, both at random, as on the sheet. Always all kinds, whatever is switched on in the settings.
- **Length.** "Cały arkusz" (Whole sheet): 5 rows, 10 minutes, as at school. "Jeden rząd" (One row): 20 sums in 2 minutes, short enough for every day after the cards.
- **Screen.** One row at a time: its 4 blocks of 5 side by side on a tablet, one block at a time on a phone. The sum being answered is outlined; tapping another sum of the row moves to it. An answer goes in when it has as many digits as the right one, on OK, or after 3 seconds, without saying whether it is right. "Pomiń" (Skip) leaves a sum blank; after the 20th the skipped ones of the row come again while its time lasts. Skipping the hard sums first is what Rada did on paper, and is a fair way to take a timed test.
- **Time.** Each row has its own time, 2 minutes, shown as a shrinking line. When it is up, or every sum of the row has an answer, the row closes with its blanks; time left over is not carried on. "Następny rząd" (Next row) starts the next one. Setting "Czas na rząd" (Time a row): 1, 1½, 2 or 3 minutes, or no limit; 2 by default. Starting at 3 minutes and coming down to 2 lets her reach the school's pace in steps.
- **Result.** Right out of 100 (or 20) and right in each row; a table by kind (as in [Rada's result](#radas-result)): right, wrong, blank; the wrong and blank two-digit sums, each with its steps; the scores of the last 10 tests of that length as small bars.
- **Coins.** A test with the best score so far for its length pays 10 coins. Tests do not change the schedule of the cards.
- **Paper.** "Drukuj arkusz" (Print a sheet) on the result screen prints a new sheet in the school layout, with the answers on a second page, for practice on paper: the real test is written, not typed.

## Code

- `index.html`
  - `twoDigitCard(a, t)`: cards with ids such as `7x7_`, in the same store (`times-table-cards-v2`), so moving progress and the GitHub backup carry them with no change. `activeCards()` adds those whose multiplier is switched on.
  - Settings layout 7 adds `twoDigit: []` (the multipliers switched on) and `rowSeconds: 120`; `upgradeTimes()` fills them in.
  - The sum on show: a new `instance` ({ a, b, steps, split }) beside `typed`. `submit()` compares with `a × b` of the instance; `renderCard()` draws the steps; the digit input fills the box being answered.
  - `cfg(card)`: the times of the card's kind instead of `app.fastSeconds` alone.
  - The review log gets the sum itself for two-digit cards (the card id no longer says it) and whether Split was used; the CSV columns `fact,typed` stay.
  - The test: its own screen and state; past tests saved as `tests: [{ at, rowSeconds, rows: [[[a, b, typed or null, ms], …]] }]` in the same store.
  - The second progress square in `buildSquare()`.
- `i18n.js`: the new text in Polish, English, Dutch, Spanish and Persian.
- `tests/two-digit.test.js`: drawing the ones digit (all of 1 to 9 come, never twice running), the steps of a sum, grading with and without Split, the sheet generator (100 sums, every kind present over many sheets), the row ending on time or when every sum is answered, scoring a test by kind and by row.
- `README.md`: a section on the two-digit cards and the test.

## Later, if needed

- Other methods for some sums: 7 × 97 = 700 − 21, 5 × 78 = 780 ÷ 2. Splitting always works, so it comes first; these can be offered as a second way on the worked sum once splitting is quick.
- Two-digit × two-digit, for later years.

## What changed while building

- **On for everyone, once the facts are learned.** The two-digit cards are on for every child. A new card of a multiplier comes only once its facts (7 × 1 to 7 × 9 for 7) have left their first-day steps, so a child still learning the tables meets 7 × 78 after 7 × 8. For Rada every multiplier is ready.
- **The button "Sprawdzian" is under the keypad**, not in the header: in the header it took a second line at every width up to 1440 pixels, and a third on a phone.
- **After Split** the card says "Dobrze! Następnym razem spróbuj bez rozkładania." (Right! Next time, try it without splitting.) rather than the usual words for Hard, which speak of the time taken.
- **A best score pays once a day** for each length of test, so a poor test followed by a better one cannot be repeated for coins.
- **The three boxes are all open.** Any box can be filled first: a tap chooses it. Each box is checked as soon as it is filled, and the last box, the answer, is checked as soon as it is filled whatever the others hold. So a child who can already do the sum types the answer into the last box, rated by its time; one who cannot uses the steps. While the boxes show, the line with the sum has no answer of its own.
- In a row, Delete with nothing typed takes back the answer of the sum, and "Koniec rzędu" (End the row) ends the row early.
