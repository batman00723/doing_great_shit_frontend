export type SampleCall = {
  company: string;
  date: string;
  summary: string;
  next: string;
};

/** Made-up calls for the card file in the hero. The first one stands in front. */
export const SAMPLE_CALLS: SampleCall[] = [
  { company: "Northwind", date: "28 Apr", summary: "Price agreed. Only the IT review is left.", next: "Send the contract" },
  { company: "Kite Labs", date: "24 Apr", summary: "They want to start with one team of eight.", next: "Share a pilot plan" },
  { company: "Oakline", date: "21 Apr", summary: "Budget moved to next quarter.", next: "Call again in July" },
  { company: "Bluebird", date: "17 Apr", summary: "Asked how reports reach their CRM.", next: "Send export steps" },
  { company: "Fernway", date: "15 Apr", summary: "Two managers joined and liked the demo.", next: "Book a second demo" },
  { company: "Tidal", date: "11 Apr", summary: "Comparing us with one other vendor.", next: "Send the price sheet" },
  { company: "Copperleaf", date: "9 Apr", summary: "Happy with the pilot, wants more seats.", next: "Quote for 25 seats" },
  { company: "Mintworks", date: "4 Apr", summary: "Worried about setup time.", next: "Offer a setup call" },
  { company: "Harbor", date: "2 Apr", summary: "Decision sits with the finance head.", next: "Invite finance" },
  { company: "Pinegrove", date: "28 Mar", summary: "Renewal is due in six weeks.", next: "Prepare the renewal" },
  { company: "Sandpiper", date: "26 Mar", summary: "Needs reports in two languages.", next: "Check with product" },
  { company: "Larkfield", date: "21 Mar", summary: "Wants annual billing with a discount.", next: "Revise the quote" },
  { company: "Juniper Co", date: "19 Mar", summary: "Asked for a security document.", next: "Send it by Monday" },
  { company: "Redwater", date: "14 Mar", summary: "Their sales team doubles in May.", next: "Plan for 40 seats" },
  { company: "Stonebridge", date: "12 Mar", summary: "First call. Notes are kept by hand today.", next: "Set up a demo" },
  { company: "Willow & Co", date: "7 Mar", summary: "Interested, but on leave until April.", next: "Follow up in April" },
  { company: "Brightside", date: "5 Mar", summary: "Loved the action items view.", next: "Send a trial link" },
  { company: "Elmhurst", date: "1 Mar", summary: "Price is fine, timing is not.", next: "Check back in May" },
];
