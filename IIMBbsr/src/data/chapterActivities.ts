// Chapter activities confirmed from public sources (Nov 2026).
// Keep this list factual: add an entry only when there is a record of it
// (circular, photo, report). `source` records where each fact came from.

export interface ChapterActivity {
  date: string; // ISO date, used for sorting
  dateLabel: string;
  title: string;
  detail: string;
  venue?: string;
  source: string;
}

export const chapterActivities: ChapterActivity[] = [
  {
    date: '2026-08-22',
    dateLabel: '22 Aug 2026',
    title: 'IIM Metal Quiz 2026',
    detail: 'Bhubaneswar round of the IIM Metal Quiz.',
    source: 'Dr. Ajit Panigrahi, activity record',
  },
  {
    date: '2026-07-11',
    dateLabel: '11 Jul 2026',
    title: 'Annual General Meeting',
    detail: 'Annual General Meeting of the Bhubaneswar Chapter.',
    venue: 'Hotel Welina, Bhubaneswar',
    source: 'Dr. Ajit Panigrahi, activity record',
  },
  {
    date: '2026-06-10',
    dateLabel: '10 Jun 2026',
    title: 'Workshop with poster and metallography contest',
    detail: 'Organised jointly with CSIR-IMMT Bhubaneswar.',
    venue: 'CSIR-IMMT, Bhubaneswar',
    source: 'Dr. Ajit Panigrahi, activity record',
  },
  {
    date: '2026-04-11',
    dateLabel: '11 Apr 2026',
    title: 'IIT Bhubaneswar student affiliate chapter inaugurated',
    detail:
      'The IIM Student Affiliate Chapter at IIT Bhubaneswar, affiliated to the Bhubaneswar Chapter, was inaugurated by Prof. B. S. Murty, President of IIM (2025–26).',
    venue: 'IISER Berhampur',
    source: 'SMMME, IIT Bhubaneswar',
  },
  {
    date: '2024-05-20',
    dateLabel: '20 May 2024',
    title: 'Annual General Body Meeting',
    detail: 'Annual General Body Meeting of the chapter.',
    venue: 'CSIR-IMMT, Bhubaneswar',
    source: 'Dr. Ajit Panigrahi, activity record',
  },
  {
    date: '2023-11-22',
    dateLabel: '22–24 Nov 2023',
    title: 'IIM ATM 2023',
    detail:
      'Annual Technical Meeting of IIM, organised by the Bhubaneswar, Angul and Sambalpur chapters with Hindalco Industries.',
    venue: 'KIIT, Bhubaneswar',
    source: 'Dr. Ajit Panigrahi, activity record',
  },
  {
    date: '2023-10-19',
    dateLabel: '19 Oct 2023',
    title: 'Visit of the IIM Secretary General',
    detail: 'Brigadier Arun Kumar Ganguly, Secretary General of IIM, met chapter members.',
    venue: 'CSIR-IMMT, Bhubaneswar',
    source: 'Dr. Ajit Panigrahi, activity record',
  },
  {
    date: '2023-09-24',
    dateLabel: '24 Sep 2023',
    title: 'Annual General Body Meeting',
    detail: 'Annual General Body Meeting of the chapter.',
    venue: 'CSIR-IMMT, Bhubaneswar',
    source: 'Dr. Ajit Panigrahi, activity record',
  },
  {
    date: '2023-08-06',
    dateLabel: '6 Aug 2023',
    title: 'IIM Metal Quiz for Classes XI and XII',
    detail: 'Won by DAV Chandrasekharpur; DPS Kalinga were runners-up.',
    venue: 'SS Bhatnagar Hall, CSIR-IMMT',
    source: 'Dr. Ajit Panigrahi, activity record',
  },
  {
    date: '2023-02-24',
    dateLabel: '24 Feb 2023',
    title: 'RAISE-2023',
    detail:
      'One-day National Conference on Recent Advancements in Iron and Steel Industries and Emerging Areas, held jointly with CSIR-IMMT.',
    venue: 'CSIR-IMMT, Bhubaneswar',
    source: 'Dr. Ajit Panigrahi, activity record',
  },
  {
    date: '2022-12-19',
    dateLabel: '19 Dec 2022',
    title: 'FAME-2022 refresher course',
    detail: 'Fundamentals and Advances in Mineral Engineering, held jointly with CSIR-IMMT.',
    venue: 'CSIR-IMMT, Bhubaneswar',
    source: 'Dr. Ajit Panigrahi, activity record',
  },
  {
    date: '2022-08-07',
    dateLabel: '7 Aug 2022',
    title: 'Brahm Prakash Memorial Quiz 2022',
    detail: 'Held under the aegis of the Bhubaneswar Chapter.',
    source: 'Dr. Ajit Panigrahi, activity record',
  },
];
