import { CaseData } from '../types';

export const CASE_01: CaseData = {
  id: 'case-01',
  caseNumber: 'CASE 01',
  title: 'The Missing Exhibit',
  premise:
    "The museum's featured artwork has vanished from its gallery pedestal. Investigate where it went, why it was moved, and when it will return.",
  chapters: [
    {
      id: 1,
      numberLabel: 'Chapter 1 of 3',
      title: 'The Empty Gallery',
      intro:
        'Morning light hits an empty velvet pedestal in the main hall. Your crew needs to find out where the exhibit was taken.',
      question: 'Where did the exhibit go?',
      clues: [
        {
          id: 'c1-clue-1',
          chapterId: 1,
          order: 1,
          title: 'Transfer Slip',
          category: 'Museum Records',
          text: 'A signed transfer slip lists the conservation studio as the exhibit’s destination.',
          whyItMatters:
            'This paper trail narrows down the exact room inside the museum where the exhibit was taken.',
        },
        {
          id: 'c1-clue-2',
          chapterId: 1,
          order: 2,
          title: 'Packing Label',
          category: 'Loading Dock',
          text: 'A foam-lined packing label confirms the artwork was prepared for internal transport only.',
          whyItMatters:
            'Internal transport means the piece never left the museum grounds—ruling out outside loans.',
        },
        {
          id: 'c1-clue-3',
          chapterId: 1,
          order: 3,
          title: 'Gallery Record',
          category: 'Visitor Desk',
          text: 'The gallery logbook marks the exhibit as temporarily relocated within the museum.',
          whyItMatters:
            'Confirms the move is temporary rather than permanent storage.',
        },
      ],
      hints: {
        subtle:
          'Look closely at the destination and transport wording in the evidence you have already uncovered.',
        guided:
          'Compare the Transfer Slip destination with the Packing Label—both point to an internal museum room rather than an outside location.',
        strong:
          'The discovered records confirm the exhibit stayed inside the building and was routed specifically to the conservation studio.',
      },
      theories: [
        {
          id: 'c1-t1',
          label: 'The conservation studio',
          isCorrect: true,
        },
        {
          id: 'c1-t2',
          label: 'Loaned to another museum',
          isCorrect: false,
        },
        {
          id: 'c1-t3',
          label: 'Moved to permanent storage',
          isCorrect: false,
        },
      ],
      correctExplanation:
        'The transfer slip identifies the conservation studio as the destination, and the packing label and gallery record confirm it was a temporary internal move.',
      incorrectHint:
        'Review your discovered evidence—look at whether the artwork left the building or stayed inside.',
      completionPreview:
        'Now that you know the exhibit is in the conservation studio, Chapter 2 investigates why it had to leave the gallery.',
    },
    {
      id: 2,
      numberLabel: 'Chapter 2 of 3',
      title: 'The Repair Note',
      intro:
        'Down the quiet corridor to the conservation studio, your crew looks into why the museum moved its star piece.',
      question: 'Why was the exhibit moved?',
      clues: [
        {
          id: 'c2-clue-1',
          chapterId: 2,
          order: 1,
          title: 'Curator Note',
          category: 'Curator Desk',
          text: 'A handwritten curator note mentions that the artwork’s ornate frame had become loose.',
          whyItMatters:
            'Pinpoints a physical issue with the frame rather than a problem with the exhibition itself.',
        },
        {
          id: 'c2-clue-2',
          chapterId: 2,
          order: 2,
          title: 'Repair Order',
          category: 'Studio Log',
          text: 'The conservation studio scheduled urgent frame restoration for this week.',
          whyItMatters:
            'Shows the studio is actively fixing the loose frame so the piece stays safe.',
        },
        {
          id: 'c2-clue-3',
          chapterId: 2,
          order: 3,
          title: 'Exhibition Plan',
          category: 'Gallery Schedule',
          text: 'The updated exhibition plan still reserves the central pedestal for this artwork.',
          whyItMatters:
            'Proves the exhibition was not canceled and the museum intends to put the piece back.',
        },
      ],
      hints: {
        subtle:
          'Check what part of the exhibit needed attention according to the notes you have found.',
        guided:
          'Connect the Curator Note with the Repair Order: one identifies the issue, and the other shows what the studio scheduled.',
        strong:
          'Your discovered clues point to frame repair—the exhibition itself is still scheduled to continue.',
      },
      theories: [
        {
          id: 'c2-t1',
          label: 'Frame repair',
          isCorrect: true,
        },
        {
          id: 'c2-t2',
          label: 'Exhibition cancellation',
          isCorrect: false,
        },
        {
          id: 'c2-t3',
          label: 'A permanent loan',
          isCorrect: false,
        },
      ],
      correctExplanation:
        'The curator’s note and studio repair order confirm the artwork was moved solely to restore its loose frame.',
      incorrectHint:
        'Look at your discovered clues—do they describe a cancellation or a specific restoration task?',
      completionPreview:
        'With the frame being repaired, Chapter 3 reveals when the exhibit will return to public view.',
    },
    {
      id: 3,
      numberLabel: 'Chapter 3 of 3',
      title: 'The Return',
      intro:
        'Restoration work is wrapping up. One final question remains before the gallery can reopen the display.',
      question: 'When will the artwork return?',
      clues: [
        {
          id: 'c3-clue-1',
          chapterId: 3,
          order: 1,
          title: 'Inspection Checklist',
          category: 'Safety Check',
          text: 'The conservation checklist shows the repaired frame still needs its final safety inspection.',
          whyItMatters:
            'Identifies the single remaining step before the artwork can be hung again.',
        },
        {
          id: 'c3-clue-2',
          chapterId: 3,
          order: 2,
          title: 'Display Card',
          category: 'Gallery Pedestal',
          text: 'A prepared display card reads: "Exhibit will reopen immediately after final inspection."',
          whyItMatters:
            'Gives the exact condition that triggers the exhibit’s return to the gallery.',
        },
        {
          id: 'c3-clue-3',
          chapterId: 3,
          order: 3,
          title: 'Studio Note',
          category: 'Conservator Bench',
          text: 'The conservator’s bench note states: "Restoration is complete, pending final approval."',
          whyItMatters:
            'Confirms the physical repair is finished, so only the approval check remains.',
        },
      ],
      hints: {
        subtle:
          'Pay attention to the condition mentioned before the gallery can reopen the display.',
        guided:
          'Both the checklist and the display card refer to the same final milestone before reopening.',
        strong:
          'The restoration is already complete—the exhibit returns right after its final inspection.',
      },
      theories: [
        {
          id: 'c3-t1',
          label: 'After the final inspection',
          isCorrect: true,
        },
        {
          id: 'c3-t2',
          label: 'Immediately without checking',
          isCorrect: false,
        },
        {
          id: 'c3-t3',
          label: 'At the end of the exhibition',
          isCorrect: false,
        },
      ],
      correctExplanation:
        'Both the inspection checklist and display card confirm the artwork will return to the gallery right after its final inspection.',
      incorrectHint:
        'Check your discovered evidence—what step still needs to happen before the artwork can be displayed?',
      completionPreview: 'All three chapters solved! View your full case summary.',
    },
  ],
  finalSummary:
    'The artwork was temporarily moved to the conservation studio for frame repair and will return to the gallery right after its final inspection.',
};
