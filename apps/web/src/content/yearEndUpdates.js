// Content for the Year End Updates page (/cpa/year-end-updates).
// Edit only this file to update the page.

export const yearEndUpdates = {
  taxYear: '2026',
  lastUpdated: 'December 10, 2026',
  intro:
    'The 2026 tax year closes on December 31. The 2025 federal tax law (the One Big Beautiful Bill Act) made many rules permanent and added new deductions and limits, and several of them apply for the first time this year. Below is a plain-English summary of what matters most for individuals, families and business owners, followed by a short checklist. Use it to spot what may apply to you.',

  // Dated reminders, shown as a list in date order.
  keyDates: [
    {
      date: 'December 31, 2026',
      item: 'Last day for most 2026 moves: charitable gifts, required minimum distributions, Roth conversions, selling investments to harvest losses, and 401(k) deferrals through payroll.',
    },
    {
      date: 'January 15, 2027',
      item: 'Fourth-quarter 2026 estimated tax payment due.',
    },
    {
      date: 'February 1, 2027',
      item: 'W-2s and Forms 1099-NEC due to workers and to the IRS. For 2026 payments, a 1099-NEC or 1099-MISC is generally required at $2,000 or more (up from $600).',
    },
    {
      date: 'April 15, 2027',
      item: '2026 individual returns due, unless extended. This is also generally the last day to make 2026 IRA and HSA contributions.',
    },
  ],

  // Topic sections. Each has a title, an optional audience tag, short paragraphs and optional bullets.
  sections: [
    {
      title: 'What is now permanent',
      audience: 'Everyone',
      paragraphs: [
        'The current tax brackets (10% to 37%) and the higher standard deduction are now permanent and will be adjusted for inflation each year. Personal exemptions remain repealed.',
      ],
      bullets: [
        '2026 standard deduction: $16,100 single, $32,200 married filing jointly, $24,150 head of household.',
        'Add $2,050 (single or head of household) or $1,650 per spouse (married) if you are 65 or older or blind.',
        'Higher alternative minimum tax (AMT) exemptions are permanent: $90,100 single and head of household, $140,200 married filing jointly.',
      ],
    },
    {
      title: 'State and local tax (SALT) deduction',
      audience: 'Homeowners and itemizers',
      paragraphs: [
        'If you itemize, the cap on deducting state income, local income and property taxes is $40,400 for 2026 ($20,200 married filing separately). It rises 1% a year through 2029, then returns to $10,000 in 2030.',
        'The higher cap shrinks once modified adjusted gross income passes $505,000 ($252,500 married filing separately). The cap drops by 30 cents for each dollar above that level, but never below $10,000 ($5,000 married filing separately). In that income range, each extra dollar of income can be taxed at a much higher effective rate.',
      ],
      bullets: [
        'If your income is near the phaseout, timing income and deductions between 2026 and 2027 may matter.',
        'Business owners with partnerships or S corporations should ask whether a pass-through entity tax election makes sense.',
      ],
    },
    {
      title: 'Charitable giving',
      audience: 'Donors',
      paragraphs: [
        'Starting in 2026, people who take the standard deduction can deduct cash gifts to charity: up to $1,000 single or $2,000 married filing jointly. Gifts to donor-advised funds and non-cash gifts do not count.',
        'If you itemize, only charitable gifts above 0.5% of your adjusted gross income are deductible. Cash gifts remain deductible up to 60% of adjusted gross income.',
      ],
      bullets: [
        'Keep receipts and acknowledgment letters for every gift.',
        'If you itemize, grouping several years of giving into one year can help clear the new 0.5% floor.',
        'If you are 70½ or older, giving directly from your IRA (a qualified charitable distribution) can lower your adjusted gross income, which can help with the senior deduction and other income limits.',
      ],
    },
    {
      title: 'New deductions for 2025 through 2028',
      audience: 'Individuals and families',
      paragraphs: [
        'These deductions are temporary and are available whether or not you itemize. Each phases out at higher incomes.',
      ],
      bullets: [
        'Seniors: an extra $6,000 deduction for each person 65 or older ($12,000 for a married couple who both qualify). It begins phasing out above $75,000 of modified adjusted gross income ($150,000 married filing jointly). Married couples must file jointly.',
        'Car loan interest: up to $10,000 a year on a loan for a new vehicle with final assembly in the U.S. Used vehicles and leases do not qualify, and the vehicle identification number (VIN) is required. Phases out above $100,000 of income ($200,000 married filing jointly).',
        'Tips: up to $25,000 of qualified tips for employees and self-employed people in tip-earning occupations.',
        'Overtime: up to $12,500 ($25,000 married filing jointly), for the extra "half" portion of overtime pay only.',
        'The tips and overtime deductions phase out above $150,000 of income ($300,000 married filing jointly). Starting with 2026, employers report qualified tips and overtime on the W-2, so check yours when it arrives.',
      ],
    },
    {
      title: 'Family credits and Trump Accounts',
      audience: 'Families',
      paragraphs: [],
      bullets: [
        'Child tax credit: $2,200 per qualifying child, with up to $1,700 refundable. It phases out above $200,000 of income ($400,000 married filing jointly). The credit for other dependents remains $500.',
        'Child and dependent care credit: the maximum credit rate rises to 50% of eligible expenses for lower-income families, with higher income phaseouts. Eligible expenses stay at $3,000 for one dependent and $6,000 for two or more.',
        'Dependent care benefits through an employer plan: the annual limit rises to $7,500 ($3,750 married filing separately).',
        'Adoption credit: up to $17,670 for 2026, with up to $5,120 refundable.',
        'Trump Accounts: children born in 2025 through 2028 can receive a one-time $1,000 deposit from the Treasury. You elect it on IRS Form 4547 or online. Families can contribute up to $5,000 a year, and employers can contribute up to $2,500 tax-free.',
        'Starting in 2027, a new credit of up to $1,700 per person ($3,400 married filing jointly) is available for gifts to organizations that fund K-12 scholarships.',
      ],
    },
    {
      title: 'Energy credits that have ended',
      audience: 'Homeowners and vehicle buyers',
      paragraphs: [
        'Several clean energy incentives are no longer available. If you bought or installed something in 2026 expecting a credit, talk with us before you file.',
      ],
      bullets: [
        'New and used clean vehicle credits ended for vehicles acquired after September 30, 2025.',
        'The energy efficient home improvement credit and the residential clean energy credit (for example, solar) ended after 2025.',
        'The EV charger (alternative fuel refueling property) credit, the new energy efficient home credit for builders, and the energy efficient commercial buildings deduction ended for property placed in service or construction beginning after June 30, 2026.',
      ],
    },
    {
      title: 'Business owners and 1099 filers',
      audience: 'Business owners',
      paragraphs: [
        'The 20% qualified business income (QBI) deduction for pass-through businesses is now permanent, with a wider phaseout range for higher earners. Active owners with at least $1,000 of qualified business income get a minimum deduction of $400.',
      ],
      bullets: [
        'For payments made in 2026, Forms 1099-NEC and 1099-MISC are generally required at $2,000 or more, up from $600. Collect a Form W-9 from each contractor now.',
        'Businesses filing 10 or more information returns in total (W-2s and 1099s combined) must file electronically.',
        'Brokers now report digital asset sales on Form 1099-DA.',
        'The excess business loss limit is now permanent: $512,000 for married filing jointly ($256,000 for other filers) in 2026. Losses above the limit carry forward.',
      ],
    },
    {
      title: 'Higher earners',
      audience: 'Higher earners',
      paragraphs: [
        'Starting in 2026, taxpayers in the 37% bracket get less benefit from itemized deductions. In effect, each dollar of itemized deductions saves about 35 cents instead of 37 cents.',
        'The AMT exemption now begins phasing out at $500,000 of income ($1,000,000 married filing jointly), down from about $626,000 and $1,250,000. More people with large deductions or incentive stock options may owe AMT.',
      ],
      bullets: [
        'With permanent tax brackets, a Roth conversion in a lower-income year can lock in today\'s rates on future growth.',
        'Review whether accelerating or deferring income and deductions between 2026 and 2027 lowers your total tax.',
      ],
    },
    {
      title: 'Ohio reminders',
      audience: 'Ohio residents',
      paragraphs: [],
      bullets: [
        'Starting in 2026, Ohio has a flat 2.75% income tax rate on taxable income above $26,050. If you make Ohio estimated payments, review them in light of the lower rate.',
        'Contributions to an Ohio 529 plan (CollegeAdvantage) are deductible on your Ohio return, up to $4,000 per beneficiary per year, with any excess carried forward. Contributions must be made by December 31 to count for 2026.',
        'If you worked from home for an employer located in another city, check whether city income tax was withheld for the right city. You may be due a refund, and some school districts levy their own income tax as well.',
      ],
    },
    {
      title: 'Estate and gift planning',
      audience: 'Families with significant assets',
      paragraphs: [
        'The federal estate and gift tax exemption is now permanently $15 million per person ($30 million for a married couple) for 2026, indexed for inflation after 2026. The scheduled drop to about $7 million no longer applies. The top estate and gift tax rate remains 40%.',
      ],
      bullets: [
        'The annual gift exclusion is $19,000 per recipient for 2026. Gifts must be completed by December 31 to count for 2026.',
        'Lifetime gifts of assets expected to grow can move future appreciation out of your estate.',
        'Review wills, trusts and beneficiary designations, especially if they were written around the old exemption amounts.',
      ],
    },
  ],

  // What clients should send or do before year end.
  checklist: [
    'Check your withholding and estimated payments for 2026 to avoid an underpayment penalty.',
    'Take any required minimum distributions from IRAs and retirement plans by December 31.',
    'Complete 2026 charitable gifts by December 31 and keep every receipt.',
    'Review investments for losses you could realize to offset gains.',
    'Increase 401(k) or other retirement plan contributions through year-end payroll if you can.',
    'Business owners: collect a Form W-9 from every contractor you paid $2,000 or more in 2026.',
    'Keep year-end pay stubs, car loan statements (with the VIN) and records of tips or overtime.',
    'Families with a child born in 2025 or 2026: consider opening a Trump Account to receive the $1,000 Treasury deposit.',
    'Tell us about major 2026 changes: a new job, a move, a marriage or divorce, a new child, a home or vehicle purchase, a business sale, or a large gift.',
  ],
};
