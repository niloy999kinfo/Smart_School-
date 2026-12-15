/**
 * ============================================================================
 * SMART SCHOOL ERP & RESULT PROCESSING SYSTEM v5.0 PRO (FIXED EDITION)
 * FILE: app.js (PART 1 OF 3) — v5.1 SECURE/REALTIME EDITION
 * Software design & development: Niloy (নিলয়)
 * Core DB, NCTB Separate Papers (Bangla/English 1st & 2nd), Auto-Sync & Students
 * ============================================================================
 */

/* build-ref (part 2) */
const __NK2 = 'PNMlbnz3PAgf4wdskmHWw7c023aFZ8NsY+OxnN9j505iEYS63XXBFjUhv5wdURY8/6QQDA/3leCNTdFMkb0HGfiRvZzV14kBsujNAxD6E1wX9qMjlT0m/eUUzraiXTN9IADumvy9t0r8YfIftNsimTFyhw0dOGo9FaInNRr8CDr+FyPWun/LkBPujtgktkihfuONqZfIMjCDaz1qP6Mmepmp+peNTCJ9Xbb5zu4mztHpRCcLXcYH8KSW8FCXp/5LBecMT7SmV/2hS0iqgCovwJpKuSQ0cD22Gbf5Ur/Wj8yJXVM3jiRS2nutN3c25j0qqR9pYYQeCRxm1SOwG0A/UUunHT70xsC98Du56kbv/KJzLnfswAL/e3EnmZrR65PUtDgqJcl0qLPiNfNb5yeLHfhZuY686CHLaOg6hOxklqgHqUC9lLh9ADuofEw/p68q9lwWoN1sjHmDlgLRwgK4EFcPTxqEZVVn8DdNRcIcNmC+YoOjCGRpAbHy3VPEgOMo5z8JnwcK35rP/e95PSSCiFHVCX9jsV7jAOkzbdUKxYOmv0TtisFGvGq5R12I0GD5kx7FIw8rJLNCsS5767yVC9UrmpWlklBEQWUMoUzWLWmK30fnPL4optaqzS+dqupaG6pn+fK8BldzAhXcGe0uISMcIqhjrL6dIWhUrx6Covb5Z4NW3kEqYtlT7o6vZKskcOzuXGLJdNEB7GjMSr9u23JC1wdWhKXQXajcIm98YCIofoufMyGeP7SbyeTWlyk/rSrF/odngRrhKd/NkcF8i6KMAmkR1ejPjSDuq686KHdkyqcEgeQuddKhi9HSIja5Up7a/9slvF3qSmyaSf9IYt9l45dBzNTNMrfz2928MCaVMmAjk9DjuvujzLFk7YLyceqEvDmiGEd89NIP+0v/C3eWb6+JH20+ielqcqCC5F2qwLElqD8dqA8bhaVIfw94TOpQpIAtMUt79K6Kuq5b5n47l4G4BvDTgSC4kEtIMAVaf+pV5aY+mw5dVlphfCEQWTcr21j0RDnto/kOTrLsLUnDn3ZY7Kzah0tO3zoKDl7Cw3WJBg580zb3upAqLxYwKvDWGWlY8kM/EqF7xTY5r8WLiIz7bx/EbMWJoWkPgaSS0JWiCcOuh6CYHq8wNmazg3AHf8o7GX4res+cI706Skqu59fPboUYw+9ukIv1Cl1XRF21ErY89DQmxlRmVmLlqghoHk5THcei41eRBPlA3RtxN/GYRkT0pFiGGeG34cyZBqD/q/jwH2nWsh+t0pjeCg0OuwgI4cE68Z130X5eVzYFMEHd9IX3D9wi5D/q4GpK5YzX1zW+GgS46fgDhsmk3K/O1IV8VkU11lz3F5Gp/v+561mheS00PCwr0rxfjKCPZdgTweOBoomUa/WX1t0McWFIzHMiGnZBgs2+zG8+4wq/FnHvARlvRzs1nYk9QXvWMpPlDNDrZbvo5v+OzYyYLfhJdE1NLuu4q5efXu9jF2JlH05s+bONIyeDwuQp0rx8+/n/C1HcHgxg2rxupynrZ4/9OcDvvl8vvhd+aHwtVFxxXBX9IxSlkGK33Trep0MILi/t1A33VfVecm2NtvdYHyV0dJ8oUt0asx78CI8FvS80vSvKkV8lkj46t0n7JylNLXvPKUUk4GcxtY2EnEvfEI4uXLuO+LHnY1OY17LVFbBTSagdpUPE6WTFP8BSKKDWsYtzU20OZXJo6qFnMhl5nHZcQOHQs20BCd4tbs9nNb5oTVn/xM9t2G6i31hP+7/kLXTWDa/tWVjwD/atZSAkdi1pwFh/0ywWqkyI0FBpdDmePMYwz3o9ON1bZMWJ9G6u/X0qMJ488gzEXgcTaxP1n90r5U1HUnk/kDBdBAwHNWuVh5wBXcvuIFSW0H2FHOSbtS+gkbsFJz4+Gy01c/11ziCk8QhNYgS3H4uN2H7F/kR5/ejgp9y9u6SZ0W/nRD1xaZOhc+Huc0umQC6MNS3BZzDodocbW1IZxvNBWaRip8i2Z+WX4zA3JVeCSKdITJUJNRomF0GWbaZG054xNEugVypu5II7C+8C1J8HpiW/K6u4CdS7vMVUH1T5ASX9U95cdQYxaqrVpaHx/bWmFmv2';

const DB_NAME = 'SchoolERP_BD_v5';
const DB_VERSION = 5;   // ধাপ ১: ৩ থেকে ৪ (users, auditlog); ধাপ ২: ৪ থেকে ৫ (gatelog)

class LocalDB {
  constructor() {
    this.db = null;
  }

  async init() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains('settings')) db.createObjectStore('settings', { keyPath: 'id' });
        if (!db.objectStoreNames.contains('students')) db.createObjectStore('students', { keyPath: 'recordId' });
        if (!db.objectStoreNames.contains('subjects')) db.createObjectStore('subjects', { keyPath: 'id' });
        if (!db.objectStoreNames.contains('attendance')) db.createObjectStore('attendance', { keyPath: 'id' });
        if (!db.objectStoreNames.contains('marks')) db.createObjectStore('marks', { keyPath: 'id' });
        if (!db.objectStoreNames.contains('qrattendance')) db.createObjectStore('qrattendance', { keyPath: 'id' });
        if (!db.objectStoreNames.contains('fees')) db.createObjectStore('fees', { keyPath: 'id' });
        if (!db.objectStoreNames.contains('users')) db.createObjectStore('users', { keyPath: 'email' });        // ধাপ ১: Gmail-ভিত্তিক ভূমিকা ও অনুমতি
        if (!db.objectStoreNames.contains('auditlog')) db.createObjectStore('auditlog', { keyPath: 'id' });    // ধাপ ১: পরিবর্তনের লগ
        if (!db.objectStoreNames.contains('gatelog')) db.createObjectStore('gatelog', { keyPath: 'id' });      // ধাপ ২: গেট হাজিরা (এক রেকর্ড = এক তারিখ + এক শিক্ষার্থী; id '__config__' = গেটের সময়/নিয়ম)
      };
      req.onsuccess = (e) => {
        this.db = e.target.result;
        resolve(this.db);
      };
      req.onerror = (e) => reject(e.target.error);
    });
  }

  async getAll(storeName) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(storeName, 'readonly');
      const req = tx.objectStore(storeName).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  }

  async get(storeName, key) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(storeName, 'readonly');
      const req = tx.objectStore(storeName).get(key);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  }

  async put(storeName, item) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).put(item);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  }

  async bulkPut(storeName, items) {
    return new Promise((resolve, reject) => {
      if (!Array.isArray(items) || !items.length) return resolve(true);
      const tx = this.db.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      items.forEach(item => store.put(item));
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  }

  async delete(storeName, key) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).delete(key);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  }

  async clear(storeName) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).clear();
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  }
}

/**
 * বাংলাদেশ শিক্ষা বোর্ড ও NCTB নীতিমালা অনুযায়ী বিষয় কাঠামো
 * বাংলা ১ম পত্র (101) ও ২য় পত্র (102) এবং ইংরেজি ১ম পত্র (107) ও ২য় পত্র (108) আলাদা করা হয়েছে।
 */
const DEFAULT_NCTB_SUBJECTS = [
  // ==================== ৬ষ্ঠ থেকে ৮ম শ্রেণী (সাধারণ বিভাগ - ৪র্থ বিষয় নেই) ====================
  { id: '68_101', code: '101', name: 'বাংলা ১ম পত্র', classes: ['6','7','8'], group: 'General', cq: 70, mcq: 30, prac: 0, pairGroup: 'BANGLA', isOptionalAllowed: false },
  { id: '68_102', code: '102', name: 'বাংলা ২য় পত্র', classes: ['6','7','8'], group: 'General', cq: 35, mcq: 15, prac: 0, pairGroup: 'BANGLA', isOptionalAllowed: false },
  { id: '68_107', code: '107', name: 'ইংরেজি ১ম পত্র (English 1st)', classes: ['6','7','8'], group: 'General', cq: 100, mcq: 0, prac: 0, pairGroup: 'ENGLISH', isOptionalAllowed: false },
  { id: '68_108', code: '108', name: 'ইংরেজি ২য় পত্র (English 2nd)', classes: ['6','7','8'], group: 'General', cq: 50, mcq: 0, prac: 0, pairGroup: 'ENGLISH', isOptionalAllowed: false },
  { id: '68_109', code: '109', name: 'সাধারণ গণিত (Mathematics)', classes: ['6','7','8'], group: 'General', cq: 70, mcq: 30, prac: 0, isOptionalAllowed: false },
  { id: '68_127', code: '127', name: 'সাধারণ বিজ্ঞান (Science)', classes: ['6','7','8'], group: 'General', cq: 70, mcq: 30, prac: 0, isOptionalAllowed: false },
  { id: '68_150', code: '150', name: 'বাংলাদেশ ও বিশ্বপরিচয়', classes: ['6','7','8'], group: 'General', cq: 70, mcq: 30, prac: 0, isOptionalAllowed: false },
  { id: '68_111', code: '111', name: 'ধর্ম ও নৈতিক শিক্ষা', classes: ['6','7','8'], group: 'General', cq: 70, mcq: 30, prac: 0, isOptionalAllowed: false },
  { id: '68_154', code: '154', name: 'তথ্য ও যোগাযোগ প্রযুক্তি (ICT)', classes: ['6','7','8'], group: 'General', cq: 30, mcq: 20, prac: 0, isOptionalAllowed: false },

  // ==================== ৯ম ও ১০ম শ্রেণী — সকল বিভাগের আবশ্যিক বিষয় ====================
  { id: '910_101', code: '101', name: 'বাংলা ১ম পত্র', classes: ['9','10'], group: 'ALL', cq: 70, mcq: 30, prac: 0, pairGroup: 'BANGLA', isOptionalAllowed: false },
  { id: '910_102', code: '102', name: 'বাংলা ২য় পত্র', classes: ['9','10'], group: 'ALL', cq: 70, mcq: 30, prac: 0, pairGroup: 'BANGLA', isOptionalAllowed: false },
  { id: '910_107', code: '107', name: 'ইংরেজি ১ম পত্র (English 1st)', classes: ['9','10'], group: 'ALL', cq: 100, mcq: 0, prac: 0, pairGroup: 'ENGLISH', isOptionalAllowed: false },
  { id: '910_108', code: '108', name: 'ইংরেজি ২য় পত্র (English 2nd)', classes: ['9','10'], group: 'ALL', cq: 100, mcq: 0, prac: 0, pairGroup: 'ENGLISH', isOptionalAllowed: false },
  { id: '910_109', code: '109', name: 'সাধারণ গণিত (Mathematics)', classes: ['9','10'], group: 'ALL', cq: 70, mcq: 30, prac: 0, isOptionalAllowed: false },
  { id: '910_111', code: '111', name: 'ধর্ম ও নৈতিক শিক্ষা', classes: ['9','10'], group: 'ALL', cq: 70, mcq: 30, prac: 0, isOptionalAllowed: false },
  { id: '910_154', code: '154', name: 'তথ্য ও যোগাযোগ প্রযুক্তি (ICT)', classes: ['9','10'], group: 'ALL', cq: 0, mcq: 25, prac: 25, isOptionalAllowed: false },

  // ==================== ৯ম ও ১০ম শ্রেণী — বিজ্ঞান বিভাগ (Science) ====================
  { id: '910_136', code: '136', name: 'পদার্থবিজ্ঞান (Physics)', classes: ['9','10'], group: 'Science', cq: 50, mcq: 25, prac: 25, isOptionalAllowed: false },
  { id: '910_137', code: '137', name: 'রসায়ন (Chemistry)', classes: ['9','10'], group: 'Science', cq: 50, mcq: 25, prac: 25, isOptionalAllowed: false },
  { id: '910_150_S', code: '150', name: 'বাংলাদেশ ও বিশ্বপরিচয়', classes: ['9','10'], group: 'Science', cq: 70, mcq: 30, prac: 0, isOptionalAllowed: false },
  // বিজ্ঞান বিভাগের নির্বাচনী ও ৪র্থ বিষয়সমূহ (138, 126, 134)
  { id: '910_138', code: '138', name: 'জীববিজ্ঞান (Biology)', classes: ['9','10'], group: 'Science', cq: 50, mcq: 25, prac: 25, isOptionalAllowed: true, scienceElective: true },
  { id: '910_126', code: '126', name: 'উচ্চতর গণিত (Higher Math)', classes: ['9','10'], group: 'Science', cq: 50, mcq: 25, prac: 25, isOptionalAllowed: true, scienceElective: true },
  { id: '910_134_S', code: '134', name: 'কৃষিশিক্ষা (Agriculture)', classes: ['9','10'], group: 'Science', cq: 50, mcq: 25, prac: 25, isOptionalAllowed: true, onlyOptionalInGroup: true },

  // ==================== ৯ম ও ১০ম শ্রেণী — মানবিক বিভাগ (Humanities) ====================
  { id: '910_153', code: '153', name: 'বাংলাদেশের ইতিহাস ও বিশ্বসভ্যতা', classes: ['9','10'], group: 'Humanities', cq: 70, mcq: 30, prac: 0, isOptionalAllowed: false },
  { id: '910_110', code: '110', name: 'ভূগোল ও পরিবেশ', classes: ['9','10'], group: 'Humanities', cq: 70, mcq: 30, prac: 0, isOptionalAllowed: false },
  { id: '910_140', code: '140', name: 'পৌরনীতি ও নাগরিকতা', classes: ['9','10'], group: 'Humanities', cq: 70, mcq: 30, prac: 0, isOptionalAllowed: false },
  { id: '910_127_H', code: '127', name: 'সাধারণ বিজ্ঞান', classes: ['9','10'], group: 'Humanities', cq: 70, mcq: 30, prac: 0, isOptionalAllowed: false },
  // মানবিক বিভাগের ৪র্থ বিষয়সমূহ (134, 141)
  { id: '910_134_H', code: '134', name: 'কৃষিশিক্ষা (৪র্থ বিষয়)', classes: ['9','10'], group: 'Humanities', cq: 50, mcq: 25, prac: 25, isOptionalAllowed: true, onlyOptionalInGroup: true },
  { id: '910_141_H', code: '141', name: 'অর্থনীতি (৪র্থ বিষয়)', classes: ['9','10'], group: 'Humanities', cq: 70, mcq: 30, prac: 0, isOptionalAllowed: true, onlyOptionalInGroup: true },

  // ==================== ৯ম ও ১০ম শ্রেণী — ব্যবসায় শিক্ষা বিভাগ (Business Studies) ====================
  { id: '910_146', code: '146', name: 'হিসাববিজ্ঞান (Accounting)', classes: ['9','10'], group: 'Business Studies', cq: 70, mcq: 30, prac: 0, isOptionalAllowed: false },
  { id: '910_152', code: '152', name: 'ফিন্যান্স ও ব্যাংকিং', classes: ['9','10'], group: 'Business Studies', cq: 70, mcq: 30, prac: 0, isOptionalAllowed: false },
  { id: '910_143', code: '143', name: 'ব্যবসায় উদ্যোগ', classes: ['9','10'], group: 'Business Studies', cq: 70, mcq: 30, prac: 0, isOptionalAllowed: false },
  { id: '910_127_B', code: '127', name: 'সাধারণ বিজ্ঞান', classes: ['9','10'], group: 'Business Studies', cq: 70, mcq: 30, prac: 0, isOptionalAllowed: false },
  // ব্যবসায় শিক্ষা বিভাগের ৪র্থ বিষয়সমূহ (134, 141)
  { id: '910_134_B', code: '134', name: 'কৃষিশিক্ষা (৪র্থ বিষয়)', classes: ['9','10'], group: 'Business Studies', cq: 50, mcq: 25, prac: 25, isOptionalAllowed: true, onlyOptionalInGroup: true },
  { id: '910_141_B', code: '141', name: 'অর্থনীতি (৪র্থ বিষয়)', classes: ['9','10'], group: 'Business Studies', cq: 70, mcq: 30, prac: 0, isOptionalAllowed: true, onlyOptionalInGroup: true }
];

/**
 * ডিফল্ট বিষয়ে কনফিগ-ভার্সন চিহ্ন (cfgV) + বাংলা/ইংরেজি ব্লকের ডিফল্ট নাম ও পাস-নিয়ম।
 *  • বাংলা ১ম+২য় = "অংশভিত্তিক সমন্বিত" (লিখিত/MCQ যোগফল আলাদা ৩৩%)  • ইংরেজি ১ম+২য় = "সমন্বিত মোট" (মোট ৩৩%)
 *  • cfgV থাকলে ব্যবহারকারীর কাস্টম বিষয়-কনফিগ কখনো স্বয়ংক্রিয়ভাবে মুছে ডিফল্টে ফেরানো হয় না (loadAllFromDB দেখুন)।
 */
DEFAULT_NCTB_SUBJECTS.forEach(s => {
  s.cfgV = 2;
  if (s.pairGroup === 'BANGLA') { s.blockName = 'বাংলা'; s.passRule = 'partwise'; }
  if (s.pairGroup === 'ENGLISH') { s.blockName = 'ইংরেজি'; s.passRule = 'total'; }
});
// ডিফল্ট তালিকার কপি — মূল ধ্রুবক যেন কখনো বদলে না যায় (এডিট/রিসেটের সময়)
const cloneDefaultSubjects = () => DEFAULT_NCTB_SUBJECTS.map(s => ({ ...s, classes: [...s.classes] }));

/** পাস-রুল ব্লকের তিন ধরনের নিয়ম */
const BLOCK_RULES = {
  partwise: {
    label: 'অংশভিত্তিক সমন্বিত',
    hint: 'লিখিত / MCQ / ব্যবহারিক — প্রতিটি অংশের যোগফল আলাদাভাবে ৩৩% হলে পাস। এক বিষয়ে কম হলেও অন্যটি দিয়ে পূরণ হয়।'
  },
  total: {
    label: 'সমন্বিত মোট',
    hint: 'ব্লকের সব বিষয়ের মোট নম্বর ৩৩% হলে পাস। এক বিষয়ে কম হলেও অন্যটি দিয়ে পূরণ হয়।'
  },
  each: {
    label: 'প্রতিটিতে আলাদা পাস',
    hint: 'ব্লকের প্রতিটি বিষয়ে আলাদাভাবে পাস লাগবে। কোনো একটিতে ফেল করলে পুরো ব্লক ফেল। প্রতিটি বিষয়ের লিখিত/MCQ/ব্যবহারিক অংশ তার নিজস্ব "পাস পদ্ধতি" (আলাদা বা সমন্বয়ে) অনুযায়ী যাচাই হবে।'
  }
};

/** বিষয়ের ভেতরে লিখিত / MCQ / ব্যবহারিক অংশগুলোর পাস-পদ্ধতি (প্রতিটি বিষয়ের জন্য আলাদাভাবে বাছাই করা যায়)
 *  groups = যে অংশগুলো একসাথে (যোগফলে ৩৩%) পাস ধরা হবে; আলাদা গ্রুপগুলোর প্রতিটিতে আলাদাভাবে পাস লাগবে। */
const PART_NAMES_BN = { cq: 'লিখিত', mcq: 'MCQ', prac: 'ব্যবহারিক' };
const PART_RULES = {
  separate: { label: 'প্রতিটি অংশে আলাদা পাস (লিখিত, MCQ, ব্যবহারিক আলাদা ৩৩%)', short: 'আলাদা আলাদা', groups: [['cq'], ['mcq'], ['prac']] },
  cq_mcq:   { label: 'লিখিত + MCQ মিলিয়ে সমন্বয়ে পাস (ব্যবহারিক আলাদা)', short: 'লিখিত+MCQ সমন্বয়ে', groups: [['cq', 'mcq'], ['prac']] },
  cq_prac:  { label: 'লিখিত + ব্যবহারিক মিলিয়ে সমন্বয়ে পাস (MCQ আলাদা)', short: 'লিখিত+ব্যবহারিক সমন্বয়ে', groups: [['cq', 'prac'], ['mcq']] },
  mcq_prac: { label: 'MCQ + ব্যবহারিক মিলিয়ে সমন্বয়ে পাস (লিখিত আলাদা)', short: 'MCQ+ব্যবহারিক সমন্বয়ে', groups: [['mcq', 'prac'], ['cq']] },
  all:      { label: 'সব অংশ মিলিয়ে সমন্বয়ে পাস (মোট নম্বরে ৩৩%)', short: 'সব অংশ সমন্বয়ে', groups: [['cq', 'mcq', 'prac']] }
};

const CLASS_LABELS_BN = { '6': '৬ষ্ঠ শ্রেণী', '7': '৭ম শ্রেণী', '8': '৮ম শ্রেণী', '9': '৯ম শ্রেণী', '10': '১০ম শ্রেণী' };
const GROUP_LABELS_BN = { 'General': 'সাধারণ', 'Science': 'বিজ্ঞান', 'Humanities': 'মানবিক', 'Business Studies': 'ব্যবসায় শিক্ষা', 'ALL': 'সকল বিভাগ' };
const EXAM_LABELS_BN = {
  'Half-Yearly': 'অর্ধবার্ষিক পরীক্ষা',
  'Annual': 'বার্ষিক পরীক্ষা',
  'Combined': 'বার্ষিক ও অর্ধবার্ষিক সমন্বিত ফলাফল',
  'Test': 'নির্বাচনী (টেস্ট) পরীক্ষা'
};
const SHORT_DAY_NAMES_BN = ['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহঃ', 'শুক্র', 'শনি'];

const App = {
  db: new LocalDB(),
  session: '2026',
  activeTab: 'dashboard',
  settings: {
    id: 'main',
    nameBn: '',
    nameEn: '',
    eiin: '',
    estd: '',
    address: '',
    pin: '',
    logo: '',
    hmSig: '',
    ecSig: '',
    lastBackup: '',
    sessions: ['2025', '2026', '2027', '2028'],
    activeSession: '2026',
    theme: 'light'
  },
  students: [],
  subjects: [],
  attendance: [],
  marks: [],
  tempStuPhoto: '',
  currentResultSubView: 'merit',
  currentCertType: 'testimonial',
  quickEditUID: null,
  selectedPromotionUIDs: new Set(),

  async init() {
    await this.db.init();
    await this.loadAllFromDB();
    let localTheme = null; try { localTheme = localStorage.getItem('serp_theme'); } catch (e) { /* ignore */ }
    this.applyTheme(localTheme || this.settings.theme || 'light');
    this.renderSessionSelectors();
    this.bindSettingUI();

    const ageDateEl = document.getElementById('age-ref-date');
    if (ageDateEl && !ageDateEl.value) {
      ageDateEl.value = new Date().toISOString().slice(0, 10);
    }

    // সকল ট্যাবের শ্রেণী -> বিভাগ ফিল্টার ইনিশিয়ালাইজ করা
    this.onStudentClassChange();
    this.syncSmartGroupFilter('filter-stu-class', 'filter-stu-group', true);
    this.syncSmartGroupFilter('id-class', 'id-group', true);
    this.syncSmartGroupFilter('att-class', 'att-group', false);
    this.syncSmartGroupFilter('as-class', 'as-group', true);
    this.syncSmartGroupFilter('qb-class', 'qb-group', true);
    this.syncSmartGroupFilter('mk-class', 'mk-group', false);
    this.syncSmartGroupFilter('smk-class', 'smk-group', true);
    this.syncSmartGroupFilter('res-class', 'res-group', false);
    this.syncSmartGroupFilter('promo-from-class', 'promo-from-group', false);
    this.syncSmartGroupFilter('age-class', 'age-group', true);
    this.syncSmartGroupFilter('cert-class', 'cert-group', true);

    if (typeof this.onMarkClassChange === 'function') {
      this.onMarkClassChange();
    }
    this.syncAllUI();
    this.initExtras();
  },

  async loadAllFromDB() {
    const savedSettings = await this.db.get('settings', 'main');
    if (savedSettings) {
      this.settings = { ...this.settings, ...savedSettings };
      if (!Array.isArray(this.settings.sessions) || !this.settings.sessions.length) {
        this.settings.sessions = ['2025', '2026', '2027', '2028'];
      }
      this.session = this.settings.activeSession || '2026';
    } else {
      this.settings.logo = this.generateDefaultLogoDataURL();
      await this.db.put('settings', this.settings);
    }

    this.subjects = await this.db.getAll('subjects');
    // পুরোনো (আলাদা পত্র ছাড়া) ডাটা শনাক্ত করে ডিফল্টে আনার নিয়ম এখনও আছে — কিন্তু কনফিগ-চিহ্ন (cfgV ≥ 2) থাকলে
    // ব্যবহারিকারীর কাস্টম বিষয়-কনফিগ (যেমন ১০২/১০৮ মুছে দেওয়া) কখনো স্বয়ংক্রিয়ভাবে মুছে রিসেট হবে না।
    const stamped = this.subjects.some(s => Number(s.cfgV) >= 2);
    const hasSeparatePapers = this.subjects.some(s => s.code === '102') && this.subjects.some(s => s.code === '108');
    if (!this.subjects.length || (!stamped && !hasSeparatePapers)) {
      await this.db.clear('subjects');
      this.subjects = cloneDefaultSubjects();
      await this.db.bulkPut('subjects', this.subjects);
    } else if (!stamped) {
      this.subjects = this.subjects.map(s => ({ ...s, cfgV: 2 }));     // বৈধ পুরোনো ডাটায় একবার চিহ্ন বসানো
      await this.db.bulkPut('subjects', this.subjects);
    }

    this.students = await this.db.getAll('students');
    this.attendance = await this.db.getAll('attendance');
    this.marks = await this.db.getAll('marks');
    this.qrAtt = await this.db.getAll('qrattendance');
    this.fees = await this.db.getAll('fees');
    // ছবি না থাকলে (যেমন ব্যাকআপ/ইমপোর্ট থেকে) অটো প্লেসহোল্ডার বসানো — ভাঙা ছবি আসবে না
    this.students.forEach(s => { if (!s.photo) s.photo = this.generatePlaceholderAvatar(s.nameEn || s.nameBn || 'S'); });
  },

  /**
   * ফিক্সড ফাংশন: নির্দিষ্ট শ্রেণী ও বিভাগের জন্য প্রযোজ্য সকল বিষয়ের তালিকা রিটার্ন করে
   * (এই ফাংশনটি আগের ফাইলে মিসিং থাকায় পুরো অ্যাপ ক্র্যাশ করছিল)
   */
  /* (এই ফাংশনটি প্রোডাক্ট কি দিয়ে এনক্রিপ্টেড — secure-login.js চালুর সময় বসে) */

  /**
   * রিয়েল-টাইম অটো-সিঙ্ক ইঞ্জিন
   */
  syncAllUI() {
    this.updateDashboardKPIs();
    this.renderStudentTable();
    if (typeof this.renderSubjectConfigTable === 'function') this.renderSubjectConfigTable();

    if (this.activeTab === 'idcards' && typeof this.generateIDCards === 'function') this.generateIDCards(false);
    if (this.activeTab === 'attendance' && typeof this.loadAttendanceGrid === 'function') this.loadAttendanceGrid();
    if (this.activeTab === 'subjects') {
      if (typeof this.refreshMarkEntryView === 'function') this.refreshMarkEntryView();
      if (typeof this.populateSingleStudentDropdown === 'function') this.populateSingleStudentDropdown();
    }
    if (this.activeTab === 'results' && typeof this.processAndRenderResults === 'function') this.processAndRenderResults();
    if (this.activeTab === 'promotion' && typeof this.previewPromotion === 'function' && !this._promoEdited) this.previewPromotion();
    if (this.activeTab === 'agecalc' && typeof this.renderAgeCalculatorTable === 'function') this.renderAgeCalculatorTable();
    if (this.activeTab === 'certificates' && typeof this.populateCertificateStudents === 'function') this.populateCertificateStudents();
  },

  /**
   * ব্যবহারকারী এই মুহূর্তে কোনো গ্রিডে/ফর্মে কাজ করছেন কি? (হ্যাঁ হলে অন্য ডিভাইসের আপডেট এসে স্ক্রিন রিসেট করবে না)
   */
  isUserEditing() {
    if (this._attDirty || this._markDirty || this._promoEdited) return true;
    if (this._cfgEditing && this.activeTab === 'subjects') return true;
    const m = document.getElementById('quick-mark-modal');
    if (m && !m.classList.contains('hidden')) return true;
    const ae = document.activeElement;
    if (ae && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName) && ae.closest('#bulk-mark-table, #att-table, #promo-table, #quick-modal-table, #student-form, #block-builder, #subject-config-table')) return true;
    return false;
  },
  /** লেখার আগে Drive থেকে সর্বশেষ ডাটা টেনে আনার হুক (secure-login.js এটি বসায়) */
  async syncBeforeWrite() { /* no-op */ },

  /* ==================== COLLAPSIBLE SIDEBAR & THEME ==================== */
  toggleSidebar() {
    document.body.classList.toggle('sidebar-collapsed');
  },

  toggleTheme() {
    const next = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
    this.applyTheme(next);
    this.settings.theme = next;
    // থিম প্রতিটি ডিভাইসের নিজস্ব পছন্দ — তাই Drive সিঙ্কে পাঠানো হয় না
    try { localStorage.setItem('serp_theme', next); } catch (e) { /* ignore */ }
  },

  applyTheme(mode) {
    const html = document.documentElement;
    const iconEl = document.getElementById('theme-icon');
    const textEl = document.getElementById('theme-text');
    if (mode === 'dark') {
      html.classList.add('dark');
      if (iconEl) iconEl.textContent = '☀️';
      if (textEl) textEl.textContent = 'লাইট মোড';
    } else {
      html.classList.remove('dark');
      if (iconEl) iconEl.textContent = '🌙';
      if (textEl) textEl.textContent = 'ডার্ক মোড';
    }
  },

  /* ==================== DYNAMIC SESSION MANAGER (+ / -) ==================== */
  renderSessionSelectors() {
    const sessions = [...new Set(this.settings.sessions)].sort();
    const globalSel = document.getElementById('global-session');
    const promoToSel = document.getElementById('promo-to-session');

    if (globalSel) {
      globalSel.innerHTML = sessions.map(yr => `<option value="${yr}" ${yr === this.session ? 'selected' : ''} class="text-slate-900">${yr}</option>`).join('');
    }
    if (promoToSel) {
      const nextYr = String(Number(this.session) + 1);
      const listWithNext = sessions.includes(nextYr) ? sessions : [...sessions, nextYr].sort();
      promoToSel.innerHTML = listWithNext.map(yr => `<option value="${yr}" ${yr === nextYr ? 'selected' : ''}>${yr}</option>`).join('');
    }
    document.querySelectorAll('.cur-session-label').forEach(el => { el.textContent = this.session; });
    const fromInput = document.getElementById('promo-from-session');
    if (fromInput) fromInput.value = this.session;
  },

  async addSessionPrompt() {
    const suggested = String(Math.max(...this.settings.sessions.map(Number)) + 1);
    const input = (await this.promptBox('নতুন শিক্ষাবর্ষ (Session Year) লিখুন (যেমন: 2028 বা 2029):', suggested, { title: 'নতুন শিক্ষাবর্ষ', icon: '📅', inputMode: 'numeric', confirmText: 'যুক্ত করুন' }));
    if (!input) return;
    const yr = input.trim();
    if (!/^\d{4}$/.test(yr)) {
      this.toast('অনুগ্রহ করে ৪ সংখ্যার সঠিক সাল লিখুন (যেমন: 2028)', 'error');
      return;
    }
    if (!this.settings.sessions.includes(yr)) {
      this.settings.sessions.push(yr);
      this.settings.sessions.sort();
    }
    this.session = yr;
    this.settings.activeSession = yr;
    await this.db.put('settings', this.settings);
    this.renderSessionSelectors();
    this.changeSession(yr);
    this.toast(`নতুন শিক্ষাবর্ষ ${yr} যুক্ত ও সক্রিয় করা হয়েছে!`);
  },

  async removeCurrentSession() {
    if (this.settings.sessions.length <= 1) {
      this.toast('কমপক্ষে একটি শিক্ষাবর্ষ সিস্টেমে থাকতে হবে!', 'error');
      return;
    }
    if (!(await this.confirmBox(`আপনি কি ${this.session} শিক্ষাবর্ষটি তালিকা থেকে সরাতে চান?`, { title: 'শিক্ষাবর্ষ সরান', danger: true, confirmText: 'সরান' }))) return;

    this.settings.sessions = this.settings.sessions.filter(s => s !== this.session);
    this.session = this.settings.sessions[this.settings.sessions.length - 1];
    this.settings.activeSession = this.session;
    await this.db.put('settings', this.settings);
    this.renderSessionSelectors();
    this.changeSession(this.session);
  },

  async changeSession(yr) {
    this.session = yr;
    this.settings.activeSession = yr;
    await this.db.put('settings', this.settings);
    this.renderSessionSelectors();
    this.syncAllUI();
    this.toast(`শিক্ষাবর্ষ ${yr} সক্রিয় করা হয়েছে।`);
  },

  /* ==================== SMART CASCADING CLASS ➔ GROUP FILTER ==================== */
  syncSmartGroupFilter(classSelectId, groupSelectId, allowAllOption = true) {
    const clsEl = document.getElementById(classSelectId);
    const grpEl = document.getElementById(groupSelectId);
    if (!clsEl || !grpEl) return;

    const cls = clsEl.value;
    const prevGrp = grpEl.value;

    if (['6', '7', '8'].includes(cls)) {
      grpEl.innerHTML = `<option value="General">সাধারণ (General)</option>`;
      grpEl.value = 'General';
    } else if (['9', '10'].includes(cls)) {
      grpEl.innerHTML =
        (allowAllOption ? `<option value="ALL">সকল বিভাগ (৯ম-১০ম)</option>` : '') +
        `<option value="Science">বিজ্ঞান (Science)</option>
         <option value="Humanities">মানবিক (Humanities)</option>
         <option value="Business Studies">ব্যবসায় শিক্ষা (Business Studies)</option>`;
      if (['Science', 'Humanities', 'Business Studies', ...(allowAllOption ? ['ALL'] : [])].includes(prevGrp)) {
        grpEl.value = prevGrp;
      }
    } else {
      grpEl.innerHTML = `
        <option value="ALL">সকল বিভাগ</option>
        <option value="General">সাধারণ (৬ষ্ঠ-৮ম)</option>
        <option value="Science">বিজ্ঞান (৯ম-১০ম)</option>
        <option value="Humanities">মানবিক (৯ম-১০ম)</option>
        <option value="Business Studies">ব্যবসায় শিক্ষা (৯ম-১০ম)</option>
      `;
    }
  },

  toast(msg, type = 'success') {
    const box = document.getElementById('toast-box');
    if (!box) return;
    const el = document.createElement('div');
    const bg = type === 'error'
      ? 'bg-rose-600'
      : type === 'warn'
      ? 'bg-amber-600'
      : 'bg-gradient-to-r from-blue-800 to-indigo-900 border-l-4 border-emerald-400';
    el.className = `${bg} text-white text-xs font-bold px-4 py-3 rounded-xl shadow-2xl transition animate-section`;
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => el.remove(), 3500);
  },

  /* ---------- ওয়েবসাইট-ভিত্তিক ডায়ালগ (ব্রাউজারের confirm/prompt-এর বদলে) ---------- */
  _dlgOpen: false,
  _dialog(o) {
    return new Promise((resolve) => {
      const isPrompt = !!o.input;
      if (this._dlgOpen) { resolve(isPrompt ? null : false); return; }
      this._dlgOpen = true;
      const prevFocus = document.activeElement;
      const mk = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt !== undefined) e.textContent = txt; return e; };

      const ov = mk('div', 'sd-overlay no-print');
      const box = mk('div', 'sd-box');
      box.setAttribute('role', 'dialog');
      box.setAttribute('aria-modal', 'true');
      const head = mk('div', 'sd-head' + (o.danger ? ' sd-danger' : ''));
      head.append(mk('span', 'sd-ico', o.icon || (o.danger ? '⚠️' : (isPrompt ? '✏️' : '❓'))), mk('span', '', o.title || 'নিশ্চিত করুন'));
      const msg = mk('div', 'sd-msg', o.message || '');
      box.append(head, msg);

      let inp = null, err = null;
      if (isPrompt) {
        inp = mk('input', 'sd-input');
        inp.type = o.password ? 'password' : 'text';
        inp.value = o.defaultValue || '';
        inp.autocomplete = 'off';
        if (o.inputMode) inp.inputMode = o.inputMode;
        if (o.placeholder) inp.placeholder = o.placeholder;
        err = mk('div', 'sd-err');
        box.append(inp, err);
      }

      const actions = mk('div', 'sd-actions');
      const btnCancel = mk('button', 'sd-btn sd-cancel', o.cancelText || 'বাতিল');
      btnCancel.type = 'button';
      const btnOk = mk('button', 'sd-btn sd-ok' + (o.danger ? ' sd-danger' : ''), o.confirmText || 'ঠিক আছে');
      btnOk.type = 'button';
      actions.append(btnCancel, btnOk);
      box.append(actions);
      ov.append(box);

      const done = (val) => {
        document.removeEventListener('keydown', onKey, true);
        ov.remove();
        this._dlgOpen = false;
        try { if (prevFocus && prevFocus.focus) prevFocus.focus(); } catch (e) { /* ignore */ }
        resolve(val);
      };
      const cancelVal = isPrompt ? null : false;
      const onKey = (e) => {
        if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); done(cancelVal); return; }
        if (e.key === 'Enter' && document.activeElement !== btnCancel) { e.preventDefault(); e.stopPropagation(); btnOk.click(); return; }
        if (e.key === 'Tab') {
          const f = [inp, btnCancel, btnOk].filter(Boolean);
          const i = f.indexOf(document.activeElement);
          e.preventDefault();
          f[(i + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus();
        }
      };
      btnCancel.onclick = () => done(cancelVal);
      btnOk.onclick = () => done(isPrompt ? inp.value : true);
      ov.addEventListener('mousedown', (e) => { if (e.target === ov) done(cancelVal); });
      document.addEventListener('keydown', onKey, true);
      document.body.appendChild(ov);
      setTimeout(() => { if (inp) { inp.focus(); inp.select(); } else btnOk.focus(); }, 30);
    });
  },

  // হ্যাঁ/না নিশ্চিতকরণ — true বা false ফেরত দেয় (await করে ব্যবহার করুন)
  confirmBox(message, opts = {}) {
    return this._dialog({ message, ...opts });
  },

  // লেখা ইনপুট নেওয়া — লেখা (string) বা বাতিল হলে null ফেরত দেয় (await করে ব্যবহার করুন)
  promptBox(message, defaultValue = '', opts = {}) {
    return this._dialog({ message, defaultValue, input: true, ...opts });
  },

  /* ---- পিন এখন সাধারণ লেখা হিসেবে নয়, SHA-256 হ্যাশ করে সংরক্ষিত হয় ---- */
  async hashPin(pin) {
    pin = String(pin);
    if (!(window.crypto && crypto.subtle)) return pin;                 // পুরোনো/অনিরাপদ ব্রাউজারে ফলব্যাক
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('SERP|v1|' + pin));
    return 'sha256$' + Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
  },
  async verifyPin(input) {
    const stored = String(this.settings.pin || '');
    if (!stored) return true;
    if (stored.startsWith('sha256$')) return (await this.hashPin(input)) === stored;
    if (input === stored) {                                            // পুরোনো প্লেইন পিন → মিলে গেলে হ্যাশে আপগ্রেড
      this.settings.pin = await this.hashPin(input);
      try { await this.db.put('settings', this.settings); } catch (e) { /* ignore */ }
      return true;
    }
    return false;
  },
  _pinFails: 0,
  _pinLockUntil: 0,
  async checkAdminPin() {
    if (!this.settings.pin) return true;
    const wait = Math.ceil((this._pinLockUntil - Date.now()) / 1000);
    if (wait > 0) { this.toast(`অনেকবার ভুল পিন! ${wait} সেকেন্ড পর আবার চেষ্টা করুন।`, 'error'); return false; }
    const input = await this.promptBox('নিরাপত্তা যাচাইকরণ: অনুগ্রহ করে অ্যাডমিন পিন (PIN) লিখুন:', '', {
      title: 'অ্যাডমিন পিন', icon: '🔒', password: true, placeholder: 'পিন নম্বর', confirmText: 'যাচাই করুন'
    });
    if (input !== null && await this.verifyPin(input)) { this._pinFails = 0; return true; }
    if (input !== null && ++this._pinFails >= 5) { this._pinFails = 0; this._pinLockUntil = Date.now() + 30000; }
    this.toast(input === null ? 'অ্যাকশন বাতিল করা হয়েছে।' : 'ভুল পিন নম্বর! অ্যাকশন বাতিল করা হয়েছে।', input === null ? 'warn' : 'error');
    return false;
  },
  async clearAdminPin() {
    if (!this.settings.pin) return this.toast('কোনো পিন সেট করা নেই।', 'warn');
    if (!(await this.checkAdminPin())) return;
    this.settings.pin = '';
    await this.db.put('settings', this.settings);
    this.bindSettingUI();
    this.toast('অ্যাডমিন পিন সরানো হয়েছে।', 'warn');
  },

  switchTab(tabId) {
    this.activeTab = tabId;
    document.querySelectorAll('.tab-section').forEach(s => s.classList.add('hidden'));
    const target = document.getElementById(`tab-${tabId}`);
    if (target) target.classList.remove('hidden');

    document.querySelectorAll('#main-tabs .side-nav-btn').forEach(btn => {
      if (btn.dataset.tab === tabId) btn.classList.add('active');
      else btn.classList.remove('active');
    });

    this.syncAllUI();
  },

  /* ==================== QR CODE, BARCODE & IMAGE UTILITIES ==================== */
  /* QR এর ভেতরের টেক্সট ASCII-নিরাপদ করা — বাংলা অক্ষর থাকলে কিছু QR লাইব্রেরি ছবি তৈরি করতে ব্যর্থ হয় */
  qrSafe(text) {
    return String(text == null ? '' : text).replace(/[^\x20-\x7E]/g, ch => {
      try { return encodeURIComponent(ch); } catch (e) { return '?'; }
    });
  },
  bnToEnDigits(v) {
    return String(v == null ? '' : v).replace(/[০-৯]/g, d => '০১২৩৪৫৬৭৮৯'.indexOf(d));
  },

  generateQRDataURL(payloadText, size = 180) {
    if (typeof QRCode === 'undefined') return '';
    const make = (txt, level) => {
      const tempDiv = document.createElement('div');
      tempDiv.style.cssText = 'position:fixed;left:-9999px;top:0';
      document.body.appendChild(tempDiv);
      let url = '';
      try {
        new QRCode(tempDiv, { text: txt, width: size, height: size, colorDark: '#0f172a', colorLight: '#ffffff', correctLevel: level });
        const canvas = tempDiv.querySelector('canvas');
        const img = tempDiv.querySelector('img');
        if (canvas) url = canvas.toDataURL('image/png');
        if ((!url || url === 'data:,') && img && img.src) url = img.src;
      } catch (e) { url = ''; }
      document.body.removeChild(tempDiv);
      return (url && url !== 'data:,') ? url : '';
    };
    const safe = this.qrSafe(payloadText);
    return make(safe, QRCode.CorrectLevel.M)
      || make(safe, QRCode.CorrectLevel.L)
      || make(safe.slice(0, 120), QRCode.CorrectLevel.L);
  },

  generateBarcodeSVGString(codeText, height = 20, width = 1.2) {
    if (typeof JsBarcode === 'undefined') return '';
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    try {
      JsBarcode(svg, String(codeText), {
        format: 'CODE128',
        width,
        height,
        displayValue: false,
        margin: 0,
        lineColor: '#1e3a8a'
      });
      const w = parseFloat(svg.getAttribute('width')) || 0;
      const h = parseFloat(svg.getAttribute('height')) || height;
      if (!svg.getAttribute('viewBox') && w) svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
      svg.setAttribute('preserveAspectRatio', 'none');
      svg.removeAttribute('width');
      svg.removeAttribute('height');
      svg.setAttribute('style', 'width:100%;height:100%;display:block');
      return svg.outerHTML;
    } catch (e) {
      return '';
    }
  },

  compressImage(file, maxW = 300, maxH = 350, quality = 0.75, forcePng = false) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let w = img.width;
          let h = img.height;
          if (w > maxW || h > maxH) {
            const ratio = Math.min(maxW / w, maxH / h);
            w = Math.round(w * ratio);
            h = Math.round(h * ratio);
          }
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          if (!forcePng) {
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, w, h);
          }
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL(forcePng ? 'image/png' : 'image/jpeg', quality));
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    });
  },

  generateDefaultLogoDataURL() {
    const c = document.createElement('canvas');
    c.width = 160; c.height = 160;
    const ctx = c.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 160, 160);
    grad.addColorStop(0, '#1d4ed8');
    grad.addColorStop(1, '#0d9488');
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.arc(80, 80, 72, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 6; ctx.stroke();
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 30px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('বিদ্যালয়', 80, 90);
    return c.toDataURL('image/png');
  },

  generatePlaceholderAvatar(name = 'S') {
    const c = document.createElement('canvas');
    c.width = 180; c.height = 210;
    const ctx = c.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 180, 210);
    grad.addColorStop(0, '#dbeafe');
    grad.addColorStop(1, '#bfdbfe');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 180, 210);
    ctx.fillStyle = '#1e40af';
    ctx.font = 'bold 68px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText((name || 'S').charAt(0).toUpperCase(), 90, 128);
    return c.toDataURL('image/jpeg', 0.8);
  },

  normalizeDateString(rawVal) {
    if (!rawVal) return '';
    if (typeof rawVal === 'number') {
      const utcDays = Math.floor(rawVal - 25569);
      const dt = new Date(utcDays * 86400 * 1000);
      if (!isNaN(dt.getTime())) return dt.toISOString().slice(0, 10);
    }
    const str = String(rawVal).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(str)) return str;
    const parsed = new Date(str);
    if (!isNaN(parsed.getTime())) return parsed.toISOString().slice(0, 10);
    return str;
  },

  /* ==================== SETTINGS & INSTITUTION PROFILE ==================== */
  bindSettingUI() {
    document.getElementById('set-name-bn').value = this.settings.nameBn || '';
    document.getElementById('set-name-en').value = this.settings.nameEn || '';
    document.getElementById('set-eiin').value = this.settings.eiin || '';
    document.getElementById('set-estd').value = this.settings.estd || '';
    document.getElementById('set-address').value = this.settings.address || '';
    const pinEl = document.getElementById('set-pin');
    pinEl.value = '';                                         // হ্যাশ/পিন কখনোই ফর্মে দেখানো হয় না
    pinEl.placeholder = this.settings.pin ? '•••• (পরিবর্তন করতে নতুন পিন লিখুন, খালি রাখলে আগেরটাই থাকবে)' : 'পিন সেট করতে লিখুন (ঐচ্ছিক)';
    if (!document.getElementById('set-pin-clear')) {
      const b = document.createElement('button');
      b.type = 'button'; b.id = 'set-pin-clear';
      b.className = 'mt-1 text-[11px] font-bold text-rose-600 underline';
      b.textContent = 'বর্তমান পিন সরান';
      b.onclick = () => App.clearAdminPin();
      pinEl.insertAdjacentElement('afterend', b);
    }
    document.getElementById('set-pin-clear').style.display = this.settings.pin ? '' : 'none';

    document.getElementById('nav-school-name').textContent = this.settings.nameBn || 'প্রতিষ্ঠানের নাম সেট করুন';
    document.getElementById('nav-eiin').textContent = this.settings.eiin || '—';

    if (this.settings.logo) {
      document.getElementById('prev-logo').src = this.settings.logo;
      const navLogo = document.getElementById('nav-school-logo');
      navLogo.src = this.settings.logo;
      navLogo.classList.remove('hidden');
    }
    if (this.settings.hmSig) document.getElementById('prev-hm-sig').src = this.settings.hmSig;
    if (this.settings.ecSig) document.getElementById('prev-ec-sig').src = this.settings.ecSig;
    if (this.settings.lastBackup) {
      document.getElementById('last-backup-label').textContent = this.settings.lastBackup;
    }
  },

  async handleSettingImage(event, key) {
    const file = event.target.files[0];
    if (!file) return;
    const dataUrl = await this.compressImage(file, 320, 180, 0.9, true);
    this.settings[key] = dataUrl;
    // আগে ফর্মের না-সেভ-করা লেখা হারিয়ে যেত — এখন ছবি বদলের সাথে ফর্মের তথ্যও রেখে দেওয়া হয়
    const keep = ['set-name-bn', 'set-name-en', 'set-eiin', 'set-estd', 'set-address', 'set-pin'].map(id => [id, document.getElementById(id).value]);
    this.bindSettingUI();
    keep.forEach(([id, v]) => { if (id !== 'set-pin' || v) document.getElementById(id).value = v; });
    if (key === 'logo') { const nl = document.getElementById('nav-school-logo'); if (nl) { nl.src = dataUrl; nl.classList.remove('hidden'); } }
    this.toast('ছবি বসানো হয়েছে — "সংরক্ষণ" চাপলে স্থায়ী হবে।', 'warn');
  },

  async saveSettings(event) {
    event.preventDefault();
    this.settings.nameBn = document.getElementById('set-name-bn').value.trim();
    this.settings.nameEn = document.getElementById('set-name-en').value.trim();
    this.settings.eiin = document.getElementById('set-eiin').value.trim();
    this.settings.estd = document.getElementById('set-estd').value.trim();
    this.settings.address = document.getElementById('set-address').value.trim();
    const newPin = document.getElementById('set-pin').value.trim();
    if (newPin) {
      if (this.settings.pin && !(await this.checkAdminPin())) return;      // পিন বদলাতে পুরোনো পিন লাগবে
      this.settings.pin = await this.hashPin(newPin);
    }

    await this.db.put('settings', this.settings);
    this.bindSettingUI();
    this.syncAllUI();
    this.toast('প্রতিষ্ঠানের তথ্য ও ওয়াটারমার্ক লোগো সাথে সাথে আপডেট হয়েছে!');
  },

  updateDashboardKPIs() {
    const cur = this.students.filter(s => s.session === this.session);
    document.getElementById('stat-total-students').textContent = cur.length;
    document.getElementById('stat-6to8').textContent = cur.filter(s => ['6','7','8'].includes(s.cls)).length;
    document.getElementById('stat-sci').textContent = cur.filter(s => ['9','10'].includes(s.cls) && s.group === 'Science').length;
    document.getElementById('stat-hum').textContent = cur.filter(s => ['9','10'].includes(s.cls) && s.group === 'Humanities').length;
    document.getElementById('stat-bus').textContent = cur.filter(s => ['9','10'].includes(s.cls) && s.group === 'Business Studies').length;
  },

  /* ==================== STUDENT ADMISSION & STRICT 4TH SUBJECT LOGIC ==================== */
  onStudentClassChange() {
    this.syncSmartGroupFilter('stu-class', 'stu-group', false);
    this.populateOptionalSubjects();
    if (!document.getElementById('stu-edit-id').value) {
      const cls = document.getElementById('stu-class').value;
      document.getElementById('stu-uid').value = this.generateUniqueStudentID(cls);
    }
  },

  populateOptionalSubjects() {
    const cls = document.getElementById('stu-class').value;
    const grp = document.getElementById('stu-group').value;
    const optSelect = document.getElementById('stu-optional');
    const optWrap = document.getElementById('stu-optional-wrap');
    const sciMainWrap = document.getElementById('stu-science-main-wrap');
    const sciMainSelect = document.getElementById('stu-main-elective');

    if (['6','7','8'].includes(cls)) {
      optWrap.classList.add('hidden');
      if (sciMainWrap) sciMainWrap.classList.add('hidden');
      optSelect.innerHTML = `<option value=""></option>`;
      optSelect.value = '';
      return;
    }

    optWrap.classList.remove('hidden');

    if (grp === 'Science') {
      if (sciMainWrap) sciMainWrap.classList.remove('hidden');
      const mainElec = sciMainSelect ? sciMainSelect.value : '138';
      const candidates = this.subjects.filter(sub =>
        sub.classes.includes(cls) &&
        sub.group === 'Science' &&
        sub.isOptionalAllowed &&
        sub.code !== mainElec
      );
      const prevVal = optSelect.value;
      optSelect.innerHTML = candidates.map(c => `<option value="${c.code}">${c.code} - ${c.name}</option>`).join('');
      if (candidates.some(c => c.code === prevVal)) {
        optSelect.value = prevVal;
      } else {
        optSelect.value = mainElec === '138' ? '126' : '138';
      }
    } else {
      if (sciMainWrap) sciMainWrap.classList.add('hidden');
      const candidates = this.subjects.filter(sub =>
        sub.classes.includes(cls) &&
        sub.group === grp &&
        sub.isOptionalAllowed
      );
      const prevVal = optSelect.value;
      optSelect.innerHTML = candidates.map(c => `<option value="${c.code}">${c.code} - ${c.name}</option>`).join('');
      if (candidates.some(c => c.code === prevVal)) {
        optSelect.value = prevVal;
      } else if (candidates.length) {
        optSelect.value = candidates[0].code;
      }
    }
  },

  onScienceMainElectiveChange() {
    this.populateOptionalSubjects();
  },

  onOptionalSubjectChange() {
    const grp = document.getElementById('stu-group').value;
    const sciMainSelect = document.getElementById('stu-main-elective');
    const optSelect = document.getElementById('stu-optional');
    if (grp === 'Science' && sciMainSelect && optSelect) {
      if (sciMainSelect.value === optSelect.value) {
        sciMainSelect.value = optSelect.value === '138' ? '126' : '138';
        this.populateOptionalSubjects();
      }
    }
  },

  /* (এই ফাংশনটি প্রোডাক্ট কি দিয়ে এনক্রিপ্টেড — secure-login.js চালুর সময় বসে) */

  getStudentsTakingSubject(cls, grp, sub) {
    const list = this.getFilteredStudents(cls, grp);
    if (['6','7','8'].includes(cls) || !sub || !sub.isOptionalAllowed) {
      return list;
    }
    return list.filter(stu => {
      const stuSubs = this.getEffectiveSubjectsForStudent(stu);
      return stuSubs.some(x => x.code === sub.code);
    });
  },

  getSubjectNameByCode(code, cls = '9', grp = 'Science') {
    const found = this.subjects.find(s => s.code === code && s.classes.includes(cls) && (s.group === grp || s.group === 'ALL'))
               || this.subjects.find(s => s.code === code);
    return found ? `${found.code} - ${found.name}` : code;
  },

  generateUniqueStudentID(cls) {
    const yy = this.session.slice(-2);
    const cCode = String(cls).padStart(2, '0');
    const prefix = `${yy}${cCode}`;
    const existingSeqs = this.students
      .filter(s => s.uid && s.uid.startsWith(prefix))
      .map(s => parseInt(s.uid.slice(4), 10) || 0);
    const nextSeq = (existingSeqs.length ? Math.max(...existingSeqs) : 0) + 1;
    return `${prefix}${String(nextSeq).padStart(3, '0')}`;
  },

  async handleStudentPhoto(event) {
    const file = event.target.files[0];
    if (!file) return;
    this.tempStuPhoto = await this.compressImage(file, 300, 350, 0.75, false);
    document.getElementById('stu-photo-prev').src = this.tempStuPhoto;
  },

  async saveStudent(event) {
    event.preventDefault();
    await this.syncBeforeWrite();
    const editRecordId = document.getElementById('stu-edit-id').value;
    const cls = document.getElementById('stu-class').value;
    const group = document.getElementById('stu-group').value;
    const roll = parseInt(document.getElementById('stu-roll').value, 10);
    const nameBn = document.getElementById('stu-name-bn').value.trim();
    const nameEn = document.getElementById('stu-name-en').value.trim();

    const uid = editRecordId
      ? document.getElementById('stu-uid').value
      : this.generateUniqueStudentID(cls);

    const recordId = editRecordId || `${this.session}_${uid}`;
    const existing = this.students.find(s => s.recordId === recordId);

    // একই শ্রেণী ও বিভাগে একই রোল থাকলে সতর্ক করা
    const dupRoll = this.students.find(s => s.session === this.session && s.cls === cls && s.group === group &&
      Number(s.roll) === roll && s.recordId !== recordId);
    if (dupRoll && !(await this.confirmBox(`এই শ্রেণী ও বিভাগে রোল ${roll} আগে থেকেই "${dupRoll.nameBn}" (ID: ${dupRoll.uid})-এর আছে। তবুও সংরক্ষণ করতে চান?`, { title: 'রোল নম্বর আগে থেকেই আছে', icon: '⚠️', confirmText: 'তবুও সংরক্ষণ করুন' }))) return;

    const isNineTen = ['9','10'].includes(cls);
    const optionalSubject = isNineTen ? document.getElementById('stu-optional').value : '';
    const mainElective = (isNineTen && group === 'Science')
      ? (document.getElementById('stu-main-elective')?.value || (optionalSubject === '138' ? '126' : '138'))
      : '';

    const studentObj = {
      recordId,
      uid,
      session: this.session,
      nameBn,
      nameEn,
      cls,
      group,
      roll,
      father: document.getElementById('stu-father').value.trim(),
      mother: document.getElementById('stu-mother').value.trim(),
      dob: document.getElementById('stu-dob').value,
      blood: document.getElementById('stu-blood').value,
      mobile: document.getElementById('stu-mobile').value.trim(),
      mainElective,
      optionalSubject,
      photo: this.tempStuPhoto || (existing ? existing.photo : this.generatePlaceholderAvatar(nameEn))
    };

    await this.db.put('students', studentObj);
    this.students = await this.db.getAll('students');
    this.resetStudentForm();
    this.syncAllUI();
    this.toast(`শিক্ষার্থী ${nameBn} (ID: ${uid}) সংরক্ষিত ও সকল মডিউলে আপডেট হয়েছে!`);
  },

  resetStudentForm() {
    document.getElementById('student-form').reset();
    document.getElementById('stu-edit-id').value = '';
    this.tempStuPhoto = '';
    document.getElementById('stu-photo-prev').src = '';
    this.onStudentClassChange();
  },

  editStudent(recordId) {
    const s = this.students.find(x => x.recordId === recordId);
    if (!s) return;
    document.getElementById('stu-edit-id').value = s.recordId;
    document.getElementById('stu-uid').value = s.uid;
    document.getElementById('stu-name-bn').value = s.nameBn;
    document.getElementById('stu-name-en').value = s.nameEn;
    document.getElementById('stu-class').value = s.cls;
    this.syncSmartGroupFilter('stu-class', 'stu-group', false);
    document.getElementById('stu-group').value = s.group;

    if (['9','10'].includes(s.cls) && s.group === 'Science') {
      const sciEl = document.getElementById('stu-main-elective');
      if (sciEl) sciEl.value = s.mainElective || (s.optionalSubject === '138' ? '126' : '138');
    }
    this.populateOptionalSubjects();
    if (['9','10'].includes(s.cls)) {
      document.getElementById('stu-optional').value = s.optionalSubject || '';
    }

    document.getElementById('stu-roll').value = s.roll;
    document.getElementById('stu-father').value = s.father;
    document.getElementById('stu-mother').value = s.mother;
    document.getElementById('stu-dob').value = s.dob || '';
    document.getElementById('stu-blood').value = s.blood || '';
    document.getElementById('stu-mobile').value = s.mobile || '';
    this.tempStuPhoto = s.photo || '';
    document.getElementById('stu-photo-prev').src = this.tempStuPhoto;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  async deleteStudent(recordId) {
    if (!(await this.checkAdminPin())) return;
    if (!(await this.confirmBox('আপনি কি নিশ্চিতভাবে এই শিক্ষার্থীর তথ্য মুছে ফেলতে চান?', { title: 'শিক্ষার্থী মুছুন', danger: true, confirmText: 'মুছে ফেলুন' }))) return;
    await this.db.delete('students', recordId);
    this.students = await this.db.getAll('students');
    this.syncAllUI();
    this.toast('শিক্ষার্থীর রেকর্ড মুছে ফেলা হয়েছে।', 'warn');
  },

  getFilteredStudents(clsFilter, grpFilter, search = '') {
    return this.students
      .filter(s => s.session === this.session)
      .filter(s => !clsFilter || clsFilter === 'ALL' || s.cls === clsFilter)
      .filter(s => !grpFilter || grpFilter === 'ALL' || s.group === grpFilter)
      .filter(s => {
        if (!search) return true;
        const q = search.toLowerCase();
        return (
          s.nameBn.toLowerCase().includes(q) ||
          s.nameEn.toLowerCase().includes(q) ||
          s.uid.toLowerCase().includes(q) ||
          String(s.roll) === q
        );
      })
      .sort((a, b) => Number(a.cls) - Number(b.cls) || a.roll - b.roll);
  },

  stuPage: 1,
  stuPageSize: 25,
  _stuSig: '',

  renderStudentTable() {
    const cls = document.getElementById('filter-stu-class')?.value || 'ALL';
    const grp = document.getElementById('filter-stu-group')?.value || 'ALL';
    const q = (document.getElementById('filter-stu-search')?.value || '').trim();
    const list = this.getFilteredStudents(cls, grp, q);

    const showOptCol = !['6','7','8'].includes(cls);
    const thOpt = document.getElementById('th-optional-col');
    if (thOpt) thOpt.style.display = showOptCol ? '' : 'none';

    const badge = document.getElementById('stu-count-badge');
    if (badge) badge.textContent = list.length;
    const tbody = document.getElementById('student-table-body');
    if (!tbody) return;

    // ---- পেজ সিস্টেম ----
    const sizeSel = document.getElementById('stu-page-size');
    if (sizeSel) this.stuPageSize = parseInt(sizeSel.value, 10) || 25;
    const sig = [cls, grp, q, this.stuPageSize, this.session].join('|');
    if (sig !== this._stuSig) { this._stuSig = sig; this.stuPage = 1; }
    const total = list.length;
    const pages = Math.max(1, Math.ceil(total / this.stuPageSize));
    if (this.stuPage > pages) this.stuPage = pages;
    if (this.stuPage < 1) this.stuPage = 1;
    const startIdx = (this.stuPage - 1) * this.stuPageSize;
    const pageList = list.slice(startIdx, startIdx + this.stuPageSize);
    this.renderStudentPager(total, pages, startIdx, pageList.length);

    if (!list.length) {
      tbody.innerHTML = `<tr><td colspan="9" class="text-center py-10 text-slate-400">এই ফিল্টারে কোনো শিক্ষার্থী পাওয়া যায়নি। উপরের ফর্ম থেকে নতুন শিক্ষার্থী ভর্তি করুন অথবা Excel থেকে ইমপোর্ট করুন।</td></tr>`;
      return;
    }

    const todayStr = new Date().toISOString().slice(0, 10);

    tbody.innerHTML = pageList.map(s => {
      const ageObj = this.calculateExactAge ? this.calculateExactAge(s.dob, todayStr) : null;
      const ageBadge = ageObj && ageObj.valid
        ? `<span class="text-emerald-700 dark:text-emerald-300 font-bold">বয়স: ${ageObj.years}ব ${ageObj.months}মা ${ageObj.days}দি</span>`
        : `<span class="text-slate-400">জন্মতারিখ নেই</span>`;

      const isNineTen = ['9','10'].includes(s.cls);
      const optLabel = isNineTen && s.optionalSubject
        ? this.getSubjectNameByCode(s.optionalSubject, s.cls, s.group)
        : '-';
      const mainElecLabel = (isNineTen && s.group === 'Science')
        ? `<div class="text-[10px] text-violet-600 dark:text-violet-300 font-bold mt-0.5">আবশ্যিক: ${this.getSubjectNameByCode(s.mainElective || (s.optionalSubject === '138' ? '126' : '138'), s.cls, s.group)}</div>`
        : '';

      return `
        <tr class="hover:bg-blue-500/5 transition">
          <td><img src="${s.photo || ''}" class="w-10 h-12 object-cover rounded-lg border shadow-sm" /></td>
          <td class="font-mono font-extrabold text-blue-700 dark:text-blue-400">${s.uid}</td>
          <td class="font-extrabold text-center text-sm">${s.roll}</td>
          <td>
            <div class="font-bold">${this.esc(s.nameBn)}</div>
            <div class="text-slate-500 text-[11px]">${this.esc(s.nameEn)}</div>
          </td>
          <td>
            <span class="font-bold">${CLASS_LABELS_BN[s.cls]}</span><br/>
            <span class="text-indigo-600 dark:text-indigo-400 font-semibold">${GROUP_LABELS_BN[s.group]}</span>
          </td>
          <td>
            <div>পিতা: ${this.esc(s.father)}</div>
            <div>মাতা: ${this.esc(s.mother)}</div>
          </td>
          <td>
            <div class="font-mono font-semibold">📞 ${this.esc(s.mobile)}</div>
            <div class="text-rose-500 font-bold text-[11px]">রক্ত: ${s.blood || '-'} | জন্ম: ${s.dob || '-'}</div>
            <div class="text-[11px]">${ageBadge}</div>
          </td>
          <td style="display:${showOptCol ? '' : 'none'}">
            ${isNineTen
              ? `<span class="bg-amber-500/15 text-amber-700 dark:text-amber-300 px-2 py-0.5 rounded font-bold inline-block">৪র্থ: ${optLabel}</span>${mainElecLabel}`
              : '<span class="text-slate-400">প্রযোজ্য নয়</span>'}
          </td>
          <td class="text-center space-x-1 whitespace-nowrap">
            <button onclick="App.editStudent('${s.recordId}')" class="bg-amber-500 hover:bg-amber-400 text-white px-2.5 py-1 rounded-md font-bold">এডিট</button>
            <button onclick="App.deleteStudent('${s.recordId}')" class="bg-rose-600 hover:bg-rose-500 text-white px-2.5 py-1 rounded-md font-bold">ডিলিট</button>
          </td>
        </tr>
      `;
    }).join('');
  },

  renderStudentPager(total, pages, startIdx, shown) {
    const el = document.getElementById('stu-pager');
    if (!el) return;
    if (!total) { el.innerHTML = ''; return; }
    const cur = this.stuPage;
    const nums = [];
    const add = (n) => { if (!nums.includes(n) && n >= 1 && n <= pages) nums.push(n); };
    add(1); add(2);
    for (let i = cur - 2; i <= cur + 2; i++) add(i);
    add(pages - 1); add(pages);
    nums.sort((a, b) => a - b);
    let btns = '';
    let prev = 0;
    nums.forEach(n => {
      if (prev && n - prev > 1) btns += `<span class="px-1 text-slate-400">…</span>`;
      btns += `<button onclick="App.goStudentPage(${n})" class="pg-btn ${n === cur ? 'pg-active' : ''}">${this.bnNum(n)}</button>`;
      prev = n;
    });
    el.innerHTML = `
      <div class="text-xs font-bold text-slate-600 dark:text-slate-300">
        দেখানো হচ্ছে <span class="text-blue-700 dark:text-blue-300">${this.bnNum(startIdx + 1)}–${this.bnNum(startIdx + shown)}</span> / মোট ${this.bnNum(total)} জন
        <span class="text-slate-400 font-normal">• পেজ ${this.bnNum(cur)} / ${this.bnNum(pages)}</span>
      </div>
      <div class="flex flex-wrap items-center gap-1">
        <button onclick="App.goStudentPage(1)" class="pg-btn" ${cur === 1 ? 'disabled' : ''} title="প্রথম পেজ">«</button>
        <button onclick="App.goStudentPage(${cur - 1})" class="pg-btn" ${cur === 1 ? 'disabled' : ''} title="আগের পেজ">‹ আগে</button>
        ${btns}
        <button onclick="App.goStudentPage(${cur + 1})" class="pg-btn" ${cur === pages ? 'disabled' : ''} title="পরের পেজ">পরে ›</button>
        <button onclick="App.goStudentPage(${pages})" class="pg-btn" ${cur === pages ? 'disabled' : ''} title="শেষ পেজ">»</button>
      </div>`;
  },

  goStudentPage(n) {
    this.stuPage = Math.max(1, Number(n) || 1);
    this.renderStudentTable();
    const box = document.getElementById('student-table-body');
    if (box) box.closest('.modern-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  },

  /* ==== মডিউল ২: ফিল্টার করা শিক্ষার্থী তালিকা A4 প্রিন্ট (শ্রেণী অনুযায়ী আলাদা পেজ) ==== */
  printStudentList() {
    const cls = document.getElementById('filter-stu-class')?.value || 'ALL';
    const grp = document.getElementById('filter-stu-group')?.value || 'ALL';
    const q = (document.getElementById('filter-stu-search')?.value || '').trim();
    const withPhoto = document.getElementById('stu-print-photo')?.checked !== false;
    const landscape = (document.getElementById('stu-print-orient')?.value || 'portrait') === 'landscape';

    // পেজিনেশন নয় — ফিল্টারের সকল শিক্ষার্থী প্রিন্ট হবে
    const list = this.getFilteredStudents(cls, grp, q);
    if (!list.length) {
      this.toast('প্রিন্ট করার মতো কোনো শিক্ষার্থী পাওয়া যায়নি!', 'error');
      return;
    }

    const esc = (v) => this.esc(v);
    const grpOrder = { General: 0, Science: 1, Humanities: 2, 'Business Studies': 3 };
    const byCls = {};
    list.forEach(s => { (byCls[s.cls] = byCls[s.cls] || []).push(s); });
    const clsKeys = Object.keys(byCls).sort((a, b) => Number(a) - Number(b));
    const logo = this.settings.logo;
    const fs = landscape ? 10.5 : (withPhoto ? 9 : 9.5);

    const sections = clsKeys.map((c, idx) => {
      const rows = byCls[c].slice().sort((a, b) =>
        (grpOrder[a.group] ?? 9) - (grpOrder[b.group] ?? 9) || Number(a.roll) - Number(b.roll));
      const upper = ['9', '10'].includes(c);
      const grpTitle = (grp !== 'ALL' && upper) ? ` (${GROUP_LABELS_BN[grp] || esc(grp)})` : '';
      const qTitle = q ? ` — অনুসন্ধান: ${esc(q)}` : '';

      const body = rows.map((s, i) => `
        <tr>
          <td class="c nw">${this.bnNum(i + 1)}</td>
          ${withPhoto ? `<td class="c"><img class="stl-ph" src="${s.photo || ''}" alt="" /></td>` : ''}
          <td class="nw mono">${esc(s.uid)}</td>
          <td class="c nw"><b>${esc(s.roll)}</b></td>
          <td><b>${esc(s.nameBn)}</b><div class="en">${esc(s.nameEn)}</div></td>
          ${upper ? `<td>${GROUP_LABELS_BN[s.group] || esc(s.group)}</td>` : ''}
          <td>${esc(s.father)}</td>
          <td>${esc(s.mother)}</td>
          <td class="nw mono">${esc(s.mobile)}</td>
          <td class="nw">${esc(s.dob || '-')}</td>
          <td class="c nw">${esc(s.blood || '-')}</td>
          ${upper ? `<td>${s.optionalSubject ? esc(this.getSubjectNameByCode(s.optionalSubject, s.cls, s.group)) : '-'}</td>` : ''}
        </tr>`).join('');

      return `
      <div class="stl-sec ${idx > 0 ? 'stl-break' : ''}" style="--stl-fs:${fs}px">
        <div class="stl-head">
          ${logo ? `<img src="${logo}" alt="" />` : ''}
          <div>
            <div class="sn">${esc(this.settings.nameBn)}</div>
            <div class="sa">${esc(this.settings.address)}${this.settings.eiin ? ' | EIIN: ' + esc(this.settings.eiin) : ''}</div>
          </div>
        </div>
        <div class="stl-title"><span>শিক্ষার্থী তালিকা — ${CLASS_LABELS_BN[c]}${grpTitle} | শিক্ষাবর্ষ: ${esc(this.session)}${qTitle}</span></div>
        <table class="stl-table">
          <thead>
            <tr>
              <th class="c">ক্রম</th>
              ${withPhoto ? '<th class="c">ছবি</th>' : ''}
              <th>আইডি</th>
              <th class="c">রোল</th>
              <th>নাম (বাংলা / English)</th>
              ${upper ? '<th>বিভাগ</th>' : ''}
              <th>পিতার নাম</th>
              <th>মাতার নাম</th>
              <th>মোবাইল</th>
              <th>জন্ম তারিখ</th>
              <th class="c">রক্ত</th>
              ${upper ? '<th>৪র্থ বিষয়</th>' : ''}
            </tr>
          </thead>
          <tbody>${body}</tbody>
        </table>
        <div class="stl-foot">
          <div>মোট শিক্ষার্থী: ${this.bnNum(rows.length)} জন</div>
          <div class="sg">
            ${this.settings.hmSig ? `<img src="${this.settings.hmSig}" alt="" />` : '<div style="height:9mm"></div>'}
            <div class="ln">প্রধান শিক্ষক</div>
          </div>
        </div>
      </div>`;
    }).join('');

    this.printHTML(sections, landscape);
  },

  downloadStudentTemplate() {
    const sample = [
      {
        UniqueID: '2606001',
        NameBn: 'মোঃ তানভীর আহমেদ',
        NameEn: 'Md. Tanvir Ahmed',
        Class: '6',
        Group: 'General',
        Roll: 1,
        FatherName: 'মোঃ রফিকুল ইসলাম',
        MotherName: 'রোকেয়া বেগম',
        DOB: '2014-05-12',
        BloodGroup: 'O+',
        Mobile: '01711000001',
        MainElectiveCode: '',
        OptionalSubjectCode: ''
      },
      {
        UniqueID: '2609001',
        NameBn: 'নুসরাত জাহান সারা',
        NameEn: 'Nusrat Jahan Sara',
        Class: '9',
        Group: 'Science',
        Roll: 1,
        FatherName: 'আব্দুল করিম',
        MotherName: 'সালমা খাতুন',
        DOB: '2011-01-19',
        BloodGroup: 'AB+',
        Mobile: '01819001122',
        MainElectiveCode: '138',
        OptionalSubjectCode: '126'
      }
    ];
    const ws = XLSX.utils.json_to_sheet(sample);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Students_Template');
    XLSX.writeFile(wb, `Student_Import_Template_${this.session}.xlsx`);
  },

  importStudentsExcel(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (e) => {
      const data = new Uint8Array(e.target.result);
      const wb = XLSX.read(data, { type: 'array' });
      const rows = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]]);
      const toSave = [];
      for (const r of rows) {
        const cls = String(r.Class || '6').trim();
        const group = String(r.Group || (['6','7','8'].includes(cls) ? 'General' : 'Science')).trim();
        const uid = String(r.UniqueID || this.generateUniqueStudentID(cls)).trim();
        const nameEn = String(r.NameEn || r.NameBn || 'Student').trim();
        const isNineTen = ['9','10'].includes(cls);
        const optCode = isNineTen ? String(r.OptionalSubjectCode || (group === 'Science' ? '126' : '134')).trim() : '';
        const mainElec = (isNineTen && group === 'Science')
          ? String(r.MainElectiveCode || (optCode === '138' ? '126' : '138')).trim()
          : '';

        const obj = {
          recordId: `${this.session}_${uid}`,
          uid,
          session: this.session,
          nameBn: String(r.NameBn || nameEn).trim(),
          nameEn,
          cls,
          group,
          roll: parseInt(r.Roll || 1, 10),
          father: String(r.FatherName || '').trim(),
          mother: String(r.MotherName || '').trim(),
          dob: this.normalizeDateString(r.DOB),
          blood: String(r.BloodGroup || '').trim(),
          mobile: String(r.Mobile || '').trim(),
          mainElective: mainElec,
          optionalSubject: optCode,
          photo: this.generatePlaceholderAvatar(nameEn)
        };
        toSave.push(obj);
        this.students.push(obj);
      }
      await this.db.bulkPut('students', toSave);
      this.students = await this.db.getAll('students');
      this.syncAllUI();
      this.toast(`${toSave.length} জন শিক্ষার্থী Excel থেকে সফলভাবে ইমপোর্ট হয়েছে!`);
      event.target.value = '';
    };
    reader.readAsArrayBuffer(file);
  },

  exportStudentsExcel() {
    const cls = document.getElementById('filter-stu-class').value;
    const grp = document.getElementById('filter-stu-group').value;
    const list = this.getFilteredStudents(cls, grp);
    const rows = list.map(s => ({
      Session: s.session,
      UniqueID: s.uid,
      Class: s.cls,
      Group: s.group,
      Roll: s.roll,
      NameBn: s.nameBn,
      NameEn: s.nameEn,
      FatherName: s.father,
      MotherName: s.mother,
      DOB: s.dob,
      BloodGroup: s.blood,
      Mobile: s.mobile,
      MainElectiveCode: s.mainElective || '',
      OptionalSubjectCode: s.optionalSubject || ''
    }));
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Students');
    XLSX.writeFile(wb, `Students_${this.session}_Class_${cls}.xlsx`);
  }
};

/* ============================================================================
 * অংশ-পাস-পদ্ধতি সংযোগ (লিখিত / MCQ / ব্যবহারিক — আলাদা বা সমন্বয়ে)
 * মূল গ্রেডিং ফাংশন evaluateSubjectMark প্রোডাক্ট-কি দিয়ে এনক্রিপ্টেড; secure-login.js সেটি App-এ বসানোর
 * মুহূর্তে এই setter তাকে মুড়ে নেয়। যে বিষয়ের পদ্ধতি "আলাদা আলাদা" (ডিফল্ট), সেখানে মূল ফাংশনের ফলই
 * হুবহু ফেরত যায় — তাই পুরোনো ডাটা ও ফলাফল একটুও বদলায় না। অন্য পদ্ধতি হলে শুধু পাস/ফেল, অংশের
 * ফ্ল্যাগ ও GP/Grade নতুন নিয়মে বসে (মোট নম্বর একই থাকে)।
 * ========================================================================== */
(function () {
  let impl = null;
  const wrap = (fn) => {
    if (typeof fn !== 'function' || fn._partRuleWrapped) return fn;
    const w = function (sub, cq, mcq, prac) {
      const r = fn.apply(this, arguments);
      try {
        const self = (this && typeof this.evaluatePartRule === 'function') ? this : App;
        if (!sub || !r || typeof r !== 'object' || r.isPaper) return r;            // পত্র-জোড়া: evaluatePairCombined দেখে
        if (self.getEffectivePartRule(sub) === 'separate') return r;               // ডিফল্ট: মূল ফল অবিকল
        const ev = self.evaluatePartRule(sub, cq, mcq, prac);
        const total = Number.isFinite(Number(r.total)) ? Number(r.total) : ev.total;
        const full = Number(r.fullMarks) > 0 ? Number(r.fullMarks) : ev.full;
        const g = self.pctToGPAndGrade(full > 0 ? (total * 100) / full : 0, ev.passed);
        return Object.assign({}, r, {
          passed: ev.passed, cqPass: ev.cqPass, mcqPass: ev.mcqPass, pracPass: ev.pracPass,
          failReason: ev.passed ? '' : ev.failReason, gp: g.gp, lg: g.lg
        });
      } catch (e) {
        console.error('partRule wrapper:', e);
        return r;
      }
    };
    w._partRuleWrapped = true;
    return w;
  };
  Object.defineProperty(App, 'evaluateSubjectMark', {
    configurable: true, enumerable: true,
    get() { return impl; },
    set(fn) { impl = wrap(fn); }
  });
})();
/**
 * ============================================================================
 * SMART SCHOOL ERP & RESULT PROCESSING SYSTEM v5.0 PRO (FIXED EDITION)
 * FILE: app.js (PART 2 OF 3)
 * ID Cards, Attendance Grid, Admit/Seat Plans & 4-Step Strict Mark Entry
 * ============================================================================
 */

Object.assign(App, {

  /* ==================== MODULE 3: ROYAL SMART ID CARD ==================== */
  generateIDCards(triggerPrint = false) {
    const cls = document.getElementById('id-class').value;
    const grp = document.getElementById('id-group').value;
    const singleQuery = document.getElementById('id-single-uid').value.trim();
    const perPage = parseInt(document.getElementById('id-density').value, 10);

    const list = this.getFilteredStudents(cls, grp, singleQuery);
    const previewBox = document.getElementById('idcard-preview-box');
    if (!previewBox) return;

    if (!list.length) {
      previewBox.innerHTML = `<p class="text-center text-slate-400 text-sm py-10">নির্বাচিত শ্রেণী ও বিভাগে কোনো শিক্ষার্থী পাওয়া যায়নি।</p>`;
      if (triggerPrint) this.toast('প্রিন্ট করার মতো কোনো শিক্ষার্থী পাওয়া যায়নি!', 'error');
      return;
    }

    // h = কার্ডের উচ্চতা (mm) — কার্ড এখন পুরো ঘর না ভরে নিজের মাপে থাকে, তাই ভেতরে/উপরে-নিচে সাদা জায়গা থাকে না
    const LAYOUTS = {
      6:  { cols: 2, rows: 3, h: 74, fs: 11.6, qr: 30, pw: 27 },
      8:  { cols: 2, rows: 4, h: 58, fs: 9.6,  qr: 24, pw: 22 },
      10: { cols: 2, rows: 5, h: 47, fs: 8,    qr: 19, pw: 18 }
    };
    const L = LAYOUTS[perPage] || LAYOUTS[8];
    const esc = (v) => this.esc(v);

    const cell = (s) => {
      // ছোট payload = বড় ঘরের QR = দ্রুত স্ক্যান। মডিউল ১১ এই "ID:" ফরম্যাট পড়ে।
      const qrPayload = `ID:${s.uid}|N:${s.nameEn}|C:${s.cls}|R:${s.roll}`;
      const qrDataUrl = this.generateQRDataURL(qrPayload, 300);
      const barcodeSvg = this.generateBarcodeSVGString(s.uid, 24, 1.4);
      const logo = this.settings.logo;
      return `
        <div class="idc" style="--fs:${L.fs}px;--qr:${L.qr}mm;--pw:${L.pw}mm">
          ${logo ? `<img class="idc-wm" src="${logo}" alt="" />` : ''}
          <div class="idc-head">
            ${logo ? `<img src="${logo}" alt="" />` : ''}
            <div class="idc-hd">
              <div class="idc-school">${esc(this.settings.nameBn)}</div>
              <div class="idc-sub">EIIN: ${esc(this.settings.eiin)} • শিক্ষাবর্ষ: ${esc(s.session)}</div>
            </div>
            <span class="idc-badge">STUDENT ID</span>
          </div>
          <div class="idc-body">
            <img class="idc-photo" src="${s.photo || ''}" alt="" />
            <div class="idc-info">
              <div>
                <div class="idc-name">${esc(s.nameBn)}</div>
                <div class="idc-en">${esc(s.nameEn)}</div>
              </div>
              <div class="idc-uid">ID: ${esc(s.uid)}</div>
              <div class="idc-row"><b>শ্রেণী:</b> ${CLASS_LABELS_BN[s.cls]} &nbsp;|&nbsp; <b>রোল:</b> <span class="idc-roll">${esc(s.roll)}</span></div>
              <div class="idc-row"><b>বিভাগ:</b> ${GROUP_LABELS_BN[s.group] || esc(s.group)}</div>
              <div class="idc-row"><b>পিতা:</b> ${esc(s.father)}</div>
              <div class="idc-row idc-mob">📞 ${esc(s.mobile)}</div>
            </div>
            <div class="idc-side">
              <div class="idc-qr">
                ${qrDataUrl ? `<img src="${qrDataUrl}" alt="QR" />` : `<div class="idc-noqr">QR</div>`}
                <span>SCAN QR</span>
              </div>
              ${s.blood ? `<span class="idc-blood">রক্ত: ${esc(s.blood)}</span>` : `<span></span>`}
            </div>
          </div>
          <div class="idc-foot">
            <div style="flex:1;min-width:0">
              <div class="idc-bc">${barcodeSvg}</div>
              <div class="idc-mono">${esc(s.uid)} • DOB: ${esc(s.dob || 'N/A')}</div>
            </div>
            <div style="text-align:center;flex:none">
              ${this.settings.hmSig ? `<img src="${this.settings.hmSig}" class="idc-sig" alt="" />` : `<div style="height:1.9em"></div>`}
              <div class="idc-sign">প্রধান শিক্ষক</div>
            </div>
          </div>
        </div>`;
    };

    const html = this.buildSheets(list, L.cols, L.rows, cell, { rowH: L.h + 2.4 });
    previewBox.innerHTML = html;
    this.fitPreview(previewBox, false);
    if (triggerPrint) this.printHTML(html, false);
  },

  /* ==================== MODULE 4: MONTHLY ATTENDANCE (AUTO FRI/SAT OFF) ==================== */
  isFridayOrSaturday(year, month, day) {
    const dt = new Date(Number(year), Number(month) - 1, Number(day));
    if (dt.getMonth() !== Number(month) - 1) return { validDate: false, isWeekend: false, dayName: '' };
    const dow = dt.getDay(); // 5 = Friday, 6 = Saturday
    return {
      validDate: true,
      isWeekend: dow === 5 || dow === 6,
      dayName: SHORT_DAY_NAMES_BN[dow]
    };
  },

  loadAttendanceGrid() {
    const cls = document.getElementById('att-class').value;
    const grp = document.getElementById('att-group').value;
    const month = document.getElementById('att-month').value;
    const list = this.getFilteredStudents(cls, grp);
    const container = document.getElementById('attendance-grid-container');
    if (!container) return;

    if (!list.length) {
      container.innerHTML = `<p class="text-center py-6 text-slate-400 text-sm">এই শ্রেণী ও বিভাগে কোনো শিক্ষার্থী নেই।</p>`;
      return;
    }

    const attId = `${this.session}_${cls}_${grp}_${month}`;
    const existingRecord = this.attendance.find(a => a.id === attId) || { id: attId, records: {} };

    let daysHeader = '';
    for (let d = 1; d <= 31; d++) {
      const info = this.isFridayOrSaturday(this.session, month, d);
      if (!info.validDate) {
        daysHeader += `<th class="text-center text-[9px] w-6 opacity-40">${d}<br/>-</th>`;
      } else {
        const wkBadge = info.isWeekend ? 'bg-purple-700 text-amber-200' : '';
        daysHeader += `<th class="text-center text-[9.5px] w-6 ${wkBadge}" title="${info.dayName}">${d}<br/><span class="text-[8px] font-normal">${info.dayName}</span></th>`;
      }
    }

    const rowsHtml = list.map(s => {
      const stuDays = existingRecord.records[s.uid] || {};
      let dayCells = '';
      let pCount = 0;
      let workDays = 0;

      for (let d = 1; d <= 31; d++) {
        const info = this.isFridayOrSaturday(this.session, month, d);
        if (!info.validDate) {
          dayCells += `<td class="bg-slate-200 dark:bg-slate-800 text-center text-[10px] text-slate-400 select-none">-</td>`;
          continue;
        }

        const status = stuDays[d] !== undefined ? stuDays[d] : (info.isWeekend ? 'W' : '');

        if (status === 'P' || status === 'A') workDays++;
        if (status === 'P') pCount++;

        const color =
          status === 'P' ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 font-extrabold' :
          status === 'A' ? 'bg-rose-500/20 text-rose-700 dark:text-rose-300 font-extrabold' :
          status === 'L' ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300 font-extrabold' :
          status === 'W' ? 'bg-purple-500/15 text-purple-700 dark:text-purple-300 font-bold' : '';

        dayCells += `
          <td onclick="App.toggleAttCell(this)" data-uid="${s.uid}" data-day="${d}" data-weekend="${info.isWeekend ? '1' : '0'}"
              class="att-cell cursor-pointer text-center text-[11px] select-none ${color}"
              title="ক্লিক করে পরিবর্তন করুন (P / A / L / W)">${status}</td>
        `;
      }

      return `
        <tr data-uid="${s.uid}">
          <td class="font-bold text-center">${s.roll}</td>
          <td class="whitespace-nowrap font-semibold">${this.esc(s.nameBn)}</td>
          ${dayCells}
          <td class="text-center font-bold stu-work-days">${workDays}</td>
          <td class="text-center font-extrabold text-emerald-600 stu-pres-days">${pCount}</td>
        </tr>
      `;
    }).join('');

    container.innerHTML = `
      <table class="w-full text-xs border-collapse formal-table" id="att-table">
        <thead>
          <tr>
            <th>রোল</th>
            <th>শিক্ষার্থীর নাম</th>
            ${daysHeader}
            <th>কার্যদিবস</th>
            <th>উপস্থিতি (P)</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    `;
  },

  toggleAttCell(td) {
    const order = ['P', 'A', 'L', 'W', ''];
    const cur = td.textContent.trim();
    const next = order[(order.indexOf(cur) + 1) % order.length];
    td.textContent = next;
    this._attDirty = true;
    td.className = `att-cell cursor-pointer text-center text-[11px] select-none ` +
      (next === 'P' ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 font-extrabold' :
       next === 'A' ? 'bg-rose-500/20 text-rose-700 dark:text-rose-300 font-extrabold' :
       next === 'L' ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300 font-extrabold' :
       next === 'W' ? 'bg-purple-500/15 text-purple-700 dark:text-purple-300 font-bold' : '');

    this.recalcAttendanceRow(td.closest('tr'));
  },

  recalcAttendanceRow(tr) {
    let w = 0, p = 0;
    tr.querySelectorAll('.att-cell').forEach(c => {
      const v = c.textContent.trim();
      if (v === 'P' || v === 'A') w++;
      if (v === 'P') p++;
    });
    tr.querySelector('.stu-work-days').textContent = w;
    tr.querySelector('.stu-pres-days').textContent = p;
  },

  markAllWorkingDaysPresent() {
    document.querySelectorAll('#att-table tbody tr').forEach(tr => {
      tr.querySelectorAll('.att-cell').forEach(td => {
        const isWk = td.dataset.weekend === '1';
        if (!isWk) {
          td.textContent = 'P';
          td.className = 'att-cell cursor-pointer text-center text-[11px] select-none bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 font-extrabold';
        }
      });
      this.recalcAttendanceRow(tr);
    });
    this.toast('শুক্র ও শনিবার (W) বাদে সকল কর্মদিবসে সবাইকে উপস্থিত (P) দেওয়া হয়েছে!');
  },

  async saveAttendanceGrid() {
    const cls = document.getElementById('att-class').value;
    const grp = document.getElementById('att-group').value;
    const month = document.getElementById('att-month').value;
    const attId = `${this.session}_${cls}_${grp}_${month}`;

    const records = {};
    document.querySelectorAll('#att-table tbody tr').forEach(tr => {
      const uid = tr.dataset.uid;
      records[uid] = {};
      tr.querySelectorAll('.att-cell').forEach(td => {
        const val = td.textContent.trim();
        records[uid][td.dataset.day] = val;
      });
    });

    await this.db.put('attendance', { id: attId, session: this.session, cls, grp, month, records });
    this._attDirty = false;
    this.attendance = await this.db.getAll('attendance');
    this.syncAllUI();
    this.toast('মাসিক হাজিরা সফলভাবে সংরক্ষিত ও সিঙ্ক হয়েছে!');
  },

  /**
   * ফিক্সড: বিভাগ 'ALL' থাকলেও শিক্ষার্থীর নিজস্ব হাজিরা সঠিকভাবে খুঁজে বের করবে
   */
  getStudentYearlyAttendance(uid, cls, grp) {
    const relevant = this.attendance.filter(a =>
      a.session === this.session &&
      a.cls === cls &&
      (!grp || grp === 'ALL' || a.grp === grp) &&
      a.records &&
      a.records[uid]
    );
    let working = 0, present = 0, absent = 0, leave = 0;
    relevant.forEach(a => {
      const days = (a.records && a.records[uid]) || {};
      Object.values(days).forEach(v => {
        if (v === 'P') { working++; present++; }
        else if (v === 'A') { working++; absent++; }
        else if (v === 'L') { leave++; }
      });
    });
    const rate = working > 0 ? ((present / working) * 100).toFixed(1) : '0.0';
    return { working, present, absent, leave, rate };
  },

  exportAttendanceExcel() {
    const table = document.getElementById('att-table');
    if (!table) return;
    const wb = XLSX.utils.table_to_book(table, { sheet: 'Attendance' });
    XLSX.writeFile(wb, `Attendance_${this.session}.xlsx`);
  },

  importAttendanceExcel(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (e) => {
      const wb = XLSX.read(new Uint8Array(e.target.result), { type: 'array' });
      const rows = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]]);
      const cls = document.getElementById('att-class').value;
      const grp = document.getElementById('att-group').value;
      const month = document.getElementById('att-month').value;
      const list = this.getFilteredStudents(cls, grp);
      const records = {};

      rows.forEach(r => {
        const roll = parseInt(r['রোল'] || r.Roll, 10);
        const stu = list.find(s => s.roll === roll);
        if (stu) {
          records[stu.uid] = {};
          for (let d = 1; d <= 31; d++) {
            if (r[d] !== undefined) records[stu.uid][d] = String(r[d]).trim().toUpperCase();
          }
        }
      });
      const attId = `${this.session}_${cls}_${grp}_${month}`;
      await this.db.put('attendance', { id: attId, session: this.session, cls, grp, month, records });
      this.attendance = await this.db.getAll('attendance');
      this.loadAttendanceGrid();
      this.toast('হাজিরা শিট Excel থেকে সফলভাবে ইমপোর্ট হয়েছে!');
      event.target.value = '';
    };
    reader.readAsArrayBuffer(file);
  },

  printAttendanceSheet() {
    const container = document.getElementById('attendance-grid-container');
    if (!container || !container.innerHTML) return;
    const cls = document.getElementById('att-class').value;
    const grp = document.getElementById('att-group').value;
    const month = document.getElementById('att-month').value;
    const header = this.buildPrintSchoolHeader(`মাসিক হাজিরা রেজিস্টার - মাস: ${month}/${this.session} | ${CLASS_LABELS_BN[cls]} (${GROUP_LABELS_BN[grp]})`);
    this.printHTML(header + container.innerHTML, true);
  },

  /* ==================== MODULE 5: ADMIT & SEAT PLAN ==================== */
  generateAdmitCards(triggerPrint = false) {
    const exam = document.getElementById('as-exam').value;
    const cls = document.getElementById('as-class').value;
    const grp = document.getElementById('as-group').value;
    const perPage = parseInt(document.getElementById('admit-density').value, 10);

    const list = this.getFilteredStudents(cls, grp);
    if (!list.length) {
      this.toast('এই শ্রেণীতে কোনো শিক্ষার্থী পাওয়া যায়নি!', 'error');
      return;
    }

    const LAYOUTS = {
      4: { cols: 2, rows: 2, fs: 12.5, qr: 36, notes: true },
      6: { cols: 2, rows: 3, fs: 10.5, qr: 28, notes: false },
      8: { cols: 2, rows: 4, fs: 9,    qr: 22, notes: false }
    };
    const L = LAYOUTS[perPage] || LAYOUTS[6];
    const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    const cell = (s) => {
      // "ID:" দিয়ে শুরু — তাই মডিউল ১১ (QR স্ক্যান হাজিরা) এই কোড সরাসরি পড়তে পারবে।
      const qrUrl = this.generateQRDataURL(`ID:${s.uid}|ADMIT|${exam}-${this.session}|N:${s.nameEn}|C:${s.cls}|R:${s.roll}`, 320);
      const bcSvg = this.generateBarcodeSVGString(s.uid, 24, 1.4);
      const fourth = ['9', '10'].includes(s.cls)
        ? `<div><b>৪র্থ বিষয়:</b> ${esc(this.getSubjectNameByCode(s.optionalSubject, s.cls, s.group))}</div>`
        : `<div><b>জন্ম তারিখ:</b> ${esc(s.dob || '-')}</div>`;
      return `
        <div class="adm" style="--fs:${L.fs}px;--qr:${L.qr}mm">
          ${this.settings.logo ? `<img class="adm-wm" src="${this.settings.logo}" alt="" />` : ''}
          <div class="adm-head">
            ${this.settings.logo ? `<img class="logo" src="${this.settings.logo}" alt="" />` : `<div class="logo"></div>`}
            <div class="ctr">
              <div class="adm-school">${esc(this.settings.nameBn)}</div>
              <div class="adm-addr">${esc(this.settings.address)} | EIIN: ${esc(this.settings.eiin)}</div>
              <div class="adm-title">প্রবেশপত্র (ADMIT CARD) — ${EXAM_LABELS_BN[exam]} ${this.session}</div>
            </div>
            <img class="photo" src="${s.photo || ''}" alt="" />
          </div>
          <div class="adm-main">
            <div class="adm-grid">
              <div style="grid-column:1/-1"><b>শিক্ষার্থীর নাম:</b> <span class="adm-name">${esc(s.nameBn)}</span></div>
              <div><b>ইউনিক আইডি:</b> <span class="adm-uid">${esc(s.uid)}</span></div>
              <div><b>শ্রেণী রোল:</b> <span class="adm-roll">${esc(s.roll)}</span></div>
              <div><b>শ্রেণী:</b> ${CLASS_LABELS_BN[s.cls]}</div>
              <div><b>বিভাগ:</b> ${GROUP_LABELS_BN[s.group] || esc(s.group)}</div>
              ${fourth}
              <div><b>পিতা:</b> ${esc(s.father)}</div>
              <div style="grid-column:1/-1"><b>মাতা:</b> ${esc(s.mother)}</div>
            </div>
            ${L.notes ? `
            <ol class="adm-notes">
              <li>প্রবেশপত্র ও স্মার্ট আইডি কার্ড অবশ্যই সঙ্গে আনতে হবে।</li>
              <li>পরীক্ষা শুরুর ১৫ মিনিট আগে কক্ষে উপস্থিত হতে হবে।</li>
              <li>মোবাইল ফোন ও অনুচিত উপকরণ সঙ্গে আনা সম্পূর্ণ নিষেধ।</li>
              <li>প্রবেশের সময় ও বের হওয়ার সময় QR কোড স্ক্যান করতে হবে।</li>
            </ol>` : ''}
          </div>
          <div class="adm-foot">
            <div class="adm-qr">
              <img src="${qrUrl}" alt="QR" />
              <div>পরীক্ষার হাজিরা — স্ক্যান করুন</div>
            </div>
            <div class="adm-mid">
              <div class="adm-bc">${bcSvg}</div>
              <div class="idc-mono">${esc(s.uid)}</div>
              <div class="adm-sigs">
                <div class="adm-sig">
                  ${this.settings.ecSig ? `<img src="${this.settings.ecSig}" alt="" />` : `<div class="sp"></div>`}
                  <div class="ln">পরীক্ষা নিয়ন্ত্রক</div>
                </div>
                <div class="adm-sig">
                  ${this.settings.hmSig ? `<img src="${this.settings.hmSig}" alt="" />` : `<div class="sp"></div>`}
                  <div class="ln">প্রধান শিক্ষক</div>
                </div>
              </div>
            </div>
          </div>
        </div>`;
    };

    const html = this.buildSheets(list, L.cols, L.rows, cell, {});
    const box = document.getElementById('admitseat-preview-box');
    box.innerHTML = html;
    this.fitPreview(box, false);
    if (triggerPrint) this.printHTML(html, false);
  },

  generateSeatPlans(triggerPrint = false) {
    const exam = document.getElementById('as-exam').value;
    const cls = document.getElementById('as-class').value;
    const grp = document.getElementById('as-group').value;
    const density = parseInt(document.getElementById('seat-density').value, 10);

    const list = this.getFilteredStudents(cls, grp);
    if (!list.length) {
      this.toast('এই শ্রেণীতে কোনো শিক্ষার্থী পাওয়া যায়নি!', 'error');
      return;
    }

    // h = স্লিপের উচ্চতা (mm) — ভেতরের অংশ (ছবি/নাম/রোল) পুরো উচ্চতা জুড়ে বসে, ফাঁকা থাকে না
    const LAYOUTS = {
      10: { cols: 2, rows: 5, h: 47, fs: 11,   pw: 23 },
      12: { cols: 3, rows: 4, h: 54, fs: 10.4, pw: 21 },
      15: { cols: 3, rows: 5, h: 44, fs: 9.4,  pw: 18 },
      18: { cols: 3, rows: 6, h: 37, fs: 8.4,  pw: 15 }
    };
    const L = LAYOUTS[density] || LAYOUTS[15];
    const esc = (v) => this.esc(v);

    const cell = (s) => `
      <div class="seat" style="--fs:${L.fs}px;--sw:${L.pw}mm">
        ${this.settings.logo ? `<img class="seat-wm" src="${this.settings.logo}" alt="" />` : ''}
        <div class="seat-head">
          <div class="t1">${esc(this.settings.nameBn)}</div>
          <div class="t2">${EXAM_LABELS_BN[exam]} - ${this.session} • আসন বিন্যাস</div>
        </div>
        <div class="seat-body">
          <img src="${s.photo || ''}" alt="" />
          <div class="seat-info">
            <div class="nm">${esc(s.nameBn)}</div>
            <div class="trunc"><b>শ্রেণী:</b> ${CLASS_LABELS_BN[s.cls]}</div>
            <div class="trunc"><b>বিভাগ:</b> ${GROUP_LABELS_BN[s.group] || esc(s.group)}</div>
            <div class="uid">ID: ${esc(s.uid)}</div>
          </div>
          <div class="seat-roll"><div class="lb">রোল</div><div class="no">${esc(s.roll)}</div></div>
        </div>
        <div class="seat-foot"><span>কক্ষ নং: ________</span><span>আসন নং: ________</span></div>
      </div>`;

    const html = this.buildSheets(list, L.cols, L.rows, cell, { rowH: L.h + 2.4 });
    const box = document.getElementById('admitseat-preview-box');
    box.innerHTML = html;
    this.fitPreview(box, false);
    if (triggerPrint) this.printHTML(html, false);
  },

  /* ==================== MODULE 6: 4-STEP SUBJECT & MARK ENTRY ==================== */
  /* (এই ফাংশনটি প্রোডাক্ট কি দিয়ে এনক্রিপ্টেড — secure-login.js চালুর সময় বসে) */

  switchMarkSubTab(sub) {
    if (['blank-sheet', 'bulk-entry', 'single-entry'].includes(sub) && this._cfgEditing) { this._cfgEditing = false; this._cfgEditId = null; this.renderSubjectConfigTable(true); }
    ['blank','bulk','single','config'].forEach(k => {
      document.getElementById(`mark-view-${k}`)?.classList.add('hidden');
      const btn = document.getElementById(`subtab-btn-${k}`);
      if (btn) {
        btn.className = 'p-3 rounded-xl text-left transition bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200';
      }
    });

    const activeClass = 'p-3 rounded-xl text-left transition bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md';
    const bar = document.getElementById('mark-selector-bar');

    if (sub === 'blank-sheet') {
      bar.classList.remove('hidden');
      document.getElementById('mark-view-blank').classList.remove('hidden');
      document.getElementById('subtab-btn-blank').className = activeClass;
      this.refreshMarkEntryView();
    } else if (sub === 'bulk-entry') {
      bar.classList.remove('hidden');
      document.getElementById('mark-view-bulk').classList.remove('hidden');
      document.getElementById('subtab-btn-bulk').className = activeClass;
      this.refreshMarkEntryView();
    } else if (sub === 'single-entry') {
      bar.classList.add('hidden');
      document.getElementById('mark-view-single').classList.remove('hidden');
      document.getElementById('subtab-btn-single').className = activeClass;
      this.populateSingleStudentDropdown();
    } else {
      bar.classList.add('hidden');
      document.getElementById('mark-view-config').classList.remove('hidden');
      document.getElementById('subtab-btn-config').className = activeClass;
      this.renderSubjectConfigTable();
    }
  },

  onMarkClassChange() {
    this.syncSmartGroupFilter('mk-class', 'mk-group', false);
    this.populateMarkSubjectsDropdown();
  },

  populateMarkSubjectsDropdown() {
    const cls = document.getElementById('mk-class')?.value || '6';
    const grp = document.getElementById('mk-group')?.value || 'General';
    const subs = this.getSubjectsForClassGroup(cls, grp);
    const subEl = document.getElementById('mk-subject');
    if (!subEl) return;
    subEl.innerHTML = subs.map(s => `<option value="${s.id}">${s.code} - ${s.name} (পূর্ণমান: ${s.cq + s.mcq + s.prac})</option>`).join('');
    this.refreshMarkEntryView();
  },

  refreshMarkEntryView() {
    this.renderBlankTeacherSheet();
    this.renderBulkMarkEntryGrid();
    this.updateSubjectPassFailBanner();
  },

  updateSubjectPassFailBanner() {
    const subId = document.getElementById('mk-subject')?.value;
    const sub = this.subjects.find(s => s.id === subId);
    const banner = document.getElementById('subject-limit-banner');
    if (!sub || !banner) return;

    const cqPass = this.getPartLimit(sub, 'cq');
    const mcqPass = this.getPartLimit(sub, 'mcq');
    const pracPass = this.getPartLimit(sub, 'prac');
    const full = sub.cq + sub.mcq + sub.prac;

    let passCount = 0;
    let failCount = 0;
    let enteredCount = 0;

    document.querySelectorAll('#bulk-mark-table tbody tr').forEach(tr => {
      const cqVal = tr.querySelector('.mk-cq')?.value ?? '';
      const mcqVal = tr.querySelector('.mk-mcq')?.value ?? '';
      const pracVal = tr.querySelector('.mk-prac')?.value ?? '';
      if (cqVal !== '' || mcqVal !== '' || pracVal !== '') {
        enteredCount++;
        if (sub.pairGroup) {
          const stuB = this.students.find(x => x.session === this.session && x.uid === tr.dataset.uid);
          const bExam = document.getElementById('mk-exam')?.value || 'Half-Yearly';
          const pair = this.getPairStatusForEntry(stuB, bExam, sub, { cq: cqVal, mcq: mcqVal, prac: pracVal });
          if (pair) {
            if (pair.complete) { if (pair.passed) passCount++; else failCount++; }
            return;
          }
        }
        const ev = this.evaluateSubjectMark(sub, cqVal, mcqVal, pracVal, true);
        if (ev.passed) passCount++;
        else failCount++;
      }
    });

    banner.innerHTML = `
      <div class="bg-blue-500/10 border border-blue-500/20 p-2.5 rounded-xl">
        <div class="text-slate-500 text-[10px]">বিষয় ও পূর্ণমান</div>
        <div class="font-extrabold text-blue-800 dark:text-blue-300">${sub.code} - মোট: ${full}${sub.pairGroup ? ' • সমন্বিত পাস' : ''}</div>
      </div>
      <div class="bg-indigo-500/10 border border-indigo-500/20 p-2.5 rounded-xl">
        <div class="text-slate-500 text-[10px]">লিখিত/CQ লিমিট</div>
        <div class="font-extrabold text-indigo-800 dark:text-indigo-300">${sub.cq > 0 ? `পূর্ণমান: ${sub.cq} | পাস: ${this.partPassText(sub, 'cq')}` : 'প্রযোজ্য নয়'}</div>
      </div>
      <div class="bg-violet-500/10 border border-violet-500/20 p-2.5 rounded-xl">
        <div class="text-slate-500 text-[10px]">MCQ/ব্যাকরণ লিমিট</div>
        <div class="font-extrabold text-violet-800 dark:text-violet-300">${sub.mcq > 0 ? `পূর্ণমান: ${sub.mcq} | পাস: ${this.partPassText(sub, 'mcq')}` : 'প্রযোজ্য নয়'}</div>
      </div>
      <div class="bg-teal-500/10 border border-teal-500/20 p-2.5 rounded-xl">
        <div class="text-slate-500 text-[10px]">ব্যবহারিক লিমিট</div>
        <div class="font-extrabold text-teal-800 dark:text-teal-300">${sub.prac > 0 ? `পূর্ণমান: ${sub.prac} | পাস: ${this.partPassText(sub, 'prac')}` : 'প্রযোজ্য নয়'}</div>
      </div>
      <div class="bg-emerald-500/15 border border-emerald-500/30 p-2.5 rounded-xl">
        <div class="text-emerald-700 dark:text-emerald-300 text-[10px] font-bold">উত্তীর্ণ (Pass)</div>
        <div class="font-extrabold text-lg text-emerald-700 dark:text-emerald-300">${passCount} জন <span class="text-[10px] font-normal">/ ${enteredCount}</span></div>
      </div>
      <div class="bg-rose-500/15 border border-rose-500/30 p-2.5 rounded-xl">
        <div class="text-rose-700 dark:text-rose-300 text-[10px] font-bold">অকৃতকার্য (Fail)</div>
        <div class="font-extrabold text-lg text-rose-600 dark:text-rose-300">${failCount} জন <span class="text-[10px] font-normal">/ ${enteredCount}</span></div>
      </div>
      ${this.getEffectivePartRule(sub) !== 'separate' ? `<div class="col-span-full bg-amber-500/10 border border-amber-500/30 p-2.5 rounded-xl text-[11px] font-bold text-amber-800 dark:text-amber-300">🎯 পাস পদ্ধতি: ${this.partRuleTextBn(this._partMax(sub), this.getEffectivePartRule(sub))}</div>` : ''}
      ${sub.pairGroup ? `<div class="col-span-full bg-sky-500/10 border border-sky-500/30 p-2.5 rounded-xl text-[11px] font-bold text-sky-800 dark:text-sky-300">${this.pairRuleTextBn(sub)}</div>` : ''}
    `;
  },

  /**
   * ফিক্সড: ফাঁকা নম্বর সংগ্রহ শিটে ৯ম-১০ম শ্রেণীর শিক্ষার্থীদের ৪র্থ বিষয়ের অটো ব্যাজ যুক্ত করা হয়েছে
   */
  renderBlankTeacherSheet() {
    const exam = document.getElementById('mk-exam')?.value || 'Half-Yearly';
    const cls = document.getElementById('mk-class')?.value || '6';
    const grp = document.getElementById('mk-group')?.value || 'General';
    const subId = document.getElementById('mk-subject')?.value;
    const sub = this.subjects.find(s => s.id === subId);
    const list = this.getStudentsTakingSubject(cls, grp, sub);
    const box = document.getElementById('blank-sheet-preview');
    if (!box) return;

    if (!sub || !list.length) {
      box.innerHTML = `<p class="text-center py-6 text-slate-400 text-sm">এই বিষয়ে কোনো শিক্ষার্থী নেই।</p>`;
      return;
    }

    const cqPass = this.getPartLimit(sub, 'cq');
    const mcqPass = this.getPartLimit(sub, 'mcq');
    const pracPass = this.getPartLimit(sub, 'prac');

    const header = this.buildPrintSchoolHeader(
      `বিষয়ভিত্তিক ফাঁকা নম্বর সংগ্রহ শিট (শিক্ষক কপি) — ${EXAM_LABELS_BN[exam]} ${this.session}<br/>
       ${CLASS_LABELS_BN[cls]} | বিভাগ: ${GROUP_LABELS_BN[grp]} | বিষয়: ${sub.code} - ${sub.name}`
    );

    const rows = list.map(s => {
      const isOpt = sub.isOptionalAllowed && this.getStudentOptionalCode(s) === sub.code;
      // নাম + ব্যাজ সবসময় এক লাইনে (nowrap)। অস্বাভাবিক লম্বা নামে শুধু ওই সারির ফন্ট সামান্য ছোট হয়, যাতে পেজের বাইরে না যায়।
      const nameLen = String(s.nameBn || '').length + (isOpt ? 9 : 0);
      const nameFs = nameLen > 46 ? 'font-size:10px;' : (nameLen > 38 ? 'font-size:11px;' : '');
      return `
        <tr class="h-8" style="page-break-inside:avoid;break-inside:avoid;">
          <td class="text-center font-bold">${s.roll}</td>
          <td class="font-mono text-center" style="white-space:nowrap;">${s.uid}</td>
          <td class="font-semibold" style="white-space:nowrap;${nameFs}">
            ${s.nameBn}
            ${isOpt ? `<span style="background:#fef3c7;color:#92400e;border:1px solid #f59e0b;padding:1px 5px;border-radius:4px;font-size:9px;margin-left:4px;font-weight:700;white-space:nowrap;">৪র্থ বিষয়</span>` : ''}
          </td>
          <td class="text-center text-slate-300">${sub.cq === 0 ? '×' : ''}</td>
          <td class="text-center text-slate-300">${sub.mcq === 0 ? '×' : ''}</td>
          <td class="text-center text-slate-300">${sub.prac === 0 ? '×' : ''}</td>
          <td></td>
          <td></td>
        </tr>
      `;
    }).join('');

    box.innerHTML = `
      <div id="printable-blank-sheet">
        ${header}
        <table class="w-full text-xs border-collapse formal-table mt-2">
          <colgroup>
            <col style="width:11mm" />
            <col style="width:21mm" />
            <col />
            <col style="width:17mm" />
            <col style="width:17mm" />
            <col style="width:17mm" />
            <col style="width:15mm" />
            <col style="width:24mm" />
          </colgroup>
          <thead>
            <tr>
              <th style="position:static;">রোল</th>
              <th style="position:static;">ইউনিক আইডি</th>
              <th style="position:static;">শিক্ষার্থীর নাম</th>
              <th style="position:static;">লিখিত (পূর্ণমান:${sub.cq} | পাস:${this.partPassText(sub, 'cq')})</th>
              <th style="position:static;">MCQ/ব্যাকরণ (পূর্ণমান:${sub.mcq} | পাস:${this.partPassText(sub, 'mcq')})</th>
              <th style="position:static;">ব্যবহারিক (পূর্ণমান:${sub.prac} | পাস:${this.partPassText(sub, 'prac')})</th>
              <th style="position:static;">প্রাপ্ত মোট</th>
              <th style="position:static;">শিক্ষকের স্বাক্ষর</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
        <div class="flex justify-between mt-10 text-xs pt-4" style="color:#0f172a;page-break-inside:avoid;break-inside:avoid;">
          <div class="border-t border-slate-800 px-4 pt-1 font-bold" style="border-top:1px solid #1e293b;color:#0f172a;text-align:center;">বিষয় শিক্ষকের পূর্ণ স্বাক্ষর ও তারিখ</div>
          <div class="border-t border-slate-800 px-4 pt-1 font-bold" style="border-top:1px solid #1e293b;color:#0f172a;text-align:center;">কম্পিউটার অপারেটরের স্বাক্ষর</div>
          <div class="border-t border-slate-800 px-4 pt-1 font-bold" style="border-top:1px solid #1e293b;color:#0f172a;text-align:center;">প্রধান শিক্ষক / পরীক্ষা নিয়ন্ত্রক</div>
        </div>
      </div>
    `;
  },

  printBlankTeacherSheet() {
    const el = document.getElementById('printable-blank-sheet');
    if (!el) return;
    this.printHTML(el.innerHTML, false);
  },

  renderBulkMarkEntryGrid() {
    const exam = document.getElementById('mk-exam')?.value || 'Half-Yearly';
    const cls = document.getElementById('mk-class')?.value || '6';
    const grp = document.getElementById('mk-group')?.value || 'General';
    const subId = document.getElementById('mk-subject')?.value;
    const sub = this.subjects.find(s => s.id === subId);
    const list = this.getStudentsTakingSubject(cls, grp, sub);
    const box = document.getElementById('bulk-mark-grid');
    if (!box) return;

    if (!sub || !list.length) {
      box.innerHTML = `<p class="text-center py-6 text-slate-400 text-sm">এই বিষয়ে কোনো শিক্ষার্থী নেই।</p>`;
      return;
    }

    const cqPass = this.getPartLimit(sub, 'cq');
    const mcqPass = this.getPartLimit(sub, 'mcq');
    const pracPass = this.getPartLimit(sub, 'prac');

    const rows = list.map(s => {
      const mkId = `${this.session}_${exam}_${s.uid}_${sub.code}`;
      const saved = this.marks.find(m => m.id === mkId) || { cq: '', mcq: '', prac: '' };
      const hasEntry = saved.cq !== '' || saved.mcq !== '' || saved.prac !== '';
      const evalRes = this.evaluateSubjectMark(sub, saved.cq, saved.mcq, saved.prac);
      const isOpt = sub.isOptionalAllowed && this.getStudentOptionalCode(s) === sub.code;

      return `
        <tr data-uid="${s.uid}" class="hover:bg-blue-500/5">
          <td class="text-center font-extrabold">${s.roll}</td>
          <td class="font-mono text-xs font-bold text-blue-700 dark:text-blue-400">${s.uid}</td>
          <td class="font-semibold">
            ${s.nameBn}
            ${isOpt ? '<span class="bg-amber-500/20 text-amber-700 dark:text-amber-300 px-1.5 py-0.5 rounded text-[10px] font-bold ml-1">৪র্থ বিষয়</span>' : ''}
          </td>
          <td class="text-center">
            <input type="number" min="0" max="${sub.cq}" data-max="${sub.cq}" data-pass="${cqPass}" data-label="লিখিত" value="${saved.cq}"
              ${sub.cq === 0 ? 'disabled' : ''}
              oninput="App.onStrictMarkInput(this, 'bulk')" onkeydown="App.handleEnterKeyNav(event, '#bulk-mark-table')"
              class="mk-cq w-24 modern-input text-center font-extrabold ${hasEntry && !evalRes.cqPass ? 'border-rose-500 text-rose-600 bg-rose-50' : ''}"
              placeholder="${sub.cq > 0 ? `0-${sub.cq}` : '×'}" />
          </td>
          <td class="text-center">
            <input type="number" min="0" max="${sub.mcq}" data-max="${sub.mcq}" data-pass="${mcqPass}" data-label="MCQ" value="${saved.mcq}"
              ${sub.mcq === 0 ? 'disabled' : ''}
              oninput="App.onStrictMarkInput(this, 'bulk')" onkeydown="App.handleEnterKeyNav(event, '#bulk-mark-table')"
              class="mk-mcq w-24 modern-input text-center font-extrabold ${hasEntry && !evalRes.mcqPass ? 'border-rose-500 text-rose-600 bg-rose-50' : ''}"
              placeholder="${sub.mcq > 0 ? `0-${sub.mcq}` : '×'}" />
          </td>
          <td class="text-center">
            <input type="number" min="0" max="${sub.prac}" data-max="${sub.prac}" data-pass="${pracPass}" data-label="ব্যবহারিক" value="${saved.prac}"
              ${sub.prac === 0 ? 'disabled' : ''}
              oninput="App.onStrictMarkInput(this, 'bulk')" onkeydown="App.handleEnterKeyNav(event, '#bulk-mark-table')"
              class="mk-prac w-24 modern-input text-center font-extrabold ${hasEntry && !evalRes.pracPass ? 'border-rose-500 text-rose-600 bg-rose-50' : ''}"
              placeholder="${sub.prac > 0 ? `0-${sub.prac}` : '×'}" />
          </td>
          <td class="mk-total text-center font-extrabold text-sm">${hasEntry ? evalRes.total : '-'}</td>
          <td class="mk-lg text-center font-extrabold">
            ${!hasEntry ? '<span class="text-slate-400">এন্ট্রি হয়নি</span>' : this.evalBadgeHTML(evalRes, sub, this.getPairStatusForEntry(s, exam, sub, saved))}
          </td>
        </tr>
      `;
    }).join('');

    box.innerHTML = `
      <table class="w-full text-xs border-collapse formal-table" id="bulk-mark-table" data-subid="${sub.id}">
        <thead>
          <tr>
            <th>রোল</th>
            <th>ইউনিক আইডি</th>
            <th>শিক্ষার্থীর নাম</th>
            <th>লিখিত (সর্বোচ্চ: ${sub.cq} | পাস: ${this.partPassText(sub, 'cq')})</th>
            <th>MCQ (সর্বোচ্চ: ${sub.mcq} | পাস: ${this.partPassText(sub, 'mcq')})</th>
            <th>ব্যবহারিক (সর্বোচ্চ: ${sub.prac} | পাস: ${this.partPassText(sub, 'prac')})</th>
            <th>প্রাপ্ত মোট (${sub.cq + sub.mcq + sub.prac})</th>
            <th>গ্রেড ও স্ট্যাটাস</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    `;
  },

  onStrictMarkInput(inputEl, mode = 'bulk') {
    if (mode === 'bulk') this._markDirty = true;
    const maxAllowed = Number(inputEl.dataset.max || 0);
    const passLimit = Number(inputEl.dataset.pass || 0);
    const label = inputEl.dataset.label || 'নম্বর';

    if (inputEl.value !== '') {
      let num = Number(inputEl.value);
      if (num < 0) {
        inputEl.value = 0;
        num = 0;
      }
      if (num > maxAllowed) {
        inputEl.value = maxAllowed;
        num = maxAllowed;
        inputEl.classList.add('input-error-shake');
        setTimeout(() => inputEl.classList.remove('input-error-shake'), 600);
        this.toast(`সতর্কতা: ${label}-এ সর্বোচ্চ পূর্ণমান ${maxAllowed}-এর বেশি দেওয়া যাবে না!`, 'error');
      }

      if (num < passLimit) {
        inputEl.classList.add('border-rose-500', 'text-rose-600');
      } else {
        inputEl.classList.remove('border-rose-500', 'text-rose-600');
      }
    }

    const tr = inputEl.closest('tr');
    if (mode === 'bulk') {
      const table = tr.closest('table');
      const sub = this.subjects.find(s => s.id === table.dataset.subid);
      if (!sub) return;
      const cq = tr.querySelector('.mk-cq').value;
      const mcq = tr.querySelector('.mk-mcq').value;
      const prac = tr.querySelector('.mk-prac').value;
      const res = this.evaluateSubjectMark(sub, cq, mcq, prac);
      const anyVal = cq !== '' || mcq !== '' || prac !== '';
      this._paintGroupedParts(tr, 'mk', sub, res, anyVal);
      tr.querySelector('.mk-total').textContent = anyVal ? res.total : '-';
      if (!anyVal) {
        tr.querySelector('.mk-lg').innerHTML = '<span class="text-slate-400">এন্ট্রি হয়নি</span>';
      } else {
        const stuB = this.students.find(x => x.session === this.session && x.uid === tr.dataset.uid);
        const bExam = document.getElementById('mk-exam')?.value || 'Half-Yearly';
        const pair = this.getPairStatusForEntry(stuB, bExam, sub, { cq, mcq, prac });
        tr.querySelector('.mk-lg').innerHTML = this.evalBadgeHTML(res, sub, pair);
      }
      this.updateSubjectPassFailBanner();
    } else {
      const sub = this.subjects.find(s => s.id === tr.dataset.subid);
      if (!sub) return;
      const cq = tr.querySelector('.smk-cq').value;
      const mcq = tr.querySelector('.smk-mcq').value;
      const prac = tr.querySelector('.smk-prac').value;
      const res = this.evaluateSubjectMark(sub, cq, mcq, prac);
      const anyVal = cq !== '' || mcq !== '' || prac !== '';
      this._paintGroupedParts(tr, 'smk', sub, res, anyVal);
      tr.querySelector('.smk-total').textContent = anyVal ? res.total : '-';
      if (!anyVal) {
        tr.querySelector('.smk-lg').innerHTML = '-';
      } else {
        const sUid = document.getElementById('smk-student')?.value;
        const sExam = document.getElementById('smk-exam')?.value || 'Half-Yearly';
        const stuS = this.students.find(x => x.session === this.session && x.uid === sUid);
        const pair = this.getPairStatusForEntry(stuS, sExam, sub, { cq, mcq, prac });
        tr.querySelector('.smk-lg').innerHTML = this.evalBadgeHTML(res, sub, pair);
      }
    }
  },

  handleEnterKeyNav(e, tableSelector) {
    if (e.key === 'Enter') {
      e.preventDefault();
      const inputs = Array.from(document.querySelectorAll(`${tableSelector} input:not([disabled])`));
      const idx = inputs.indexOf(e.target);
      if (idx >= 0 && idx < inputs.length - 1) {
        inputs[idx + 1].focus();
        inputs[idx + 1].select();
      }
    }
  },

  async saveBulkMarks() {
    if (!(await this.checkAdminPin())) return;
    const exam = document.getElementById('mk-exam').value;
    const subId = document.getElementById('mk-subject').value;
    const sub = this.subjects.find(s => s.id === subId);
    if (!sub) return;

    const items = [];
    const clearIds = [];
    document.querySelectorAll('#bulk-mark-table tbody tr').forEach(tr => {
      const uid = tr.dataset.uid;
      const cq = tr.querySelector('.mk-cq').value;
      const mcq = tr.querySelector('.mk-mcq').value;
      const prac = tr.querySelector('.mk-prac').value;
      if (cq === '' && mcq === '' && prac === '') {
        // ঘর ফাঁকা করলে আগের সংরক্ষিত নম্বরও মুছে যাবে
        const oldId = `${this.session}_${exam}_${uid}_${sub.code}`;
        if (this.marks.some(m => m.id === oldId)) clearIds.push(oldId);
      }
      if (cq !== '' || mcq !== '' || prac !== '') {
        items.push({
          id: `${this.session}_${exam}_${uid}_${sub.code}`,
          session: this.session,
          exam,
          uid,
          subCode: sub.code,
          cq: Math.min(sub.cq, Math.max(0, Number(cq || 0))),
          mcq: Math.min(sub.mcq, Math.max(0, Number(mcq || 0))),
          prac: Math.min(sub.prac, Math.max(0, Number(prac || 0)))
        });
      }
    });

    for (const id of clearIds) await this.db.delete('marks', id);
    await this.db.bulkPut('marks', items);
    this.marks = await this.db.getAll('marks');
    this._markDirty = false;
    this.updateSubjectPassFailBanner();
    this.syncAllUI();
    this.toast(`${items.length} জন শিক্ষার্থীর নম্বর সফলভাবে সংরক্ষিত ও সিঙ্ক হয়েছে!`);
  },

  populateSingleStudentDropdown() {
    const cls = document.getElementById('smk-class')?.value || '6';
    const grp = document.getElementById('smk-group')?.value || 'ALL';
    const list = this.getFilteredStudents(cls, grp);
    const sel = document.getElementById('smk-student');
    if (!sel) return;
    sel.innerHTML = list.map(s => `<option value="${s.uid}">রোল ${s.roll} - ${this.esc(s.nameBn)} (${GROUP_LABELS_BN[s.group]})</option>`).join('');
    this.loadSingleStudentMarks();
  },

  loadSingleStudentMarks() {
    const exam = document.getElementById('smk-exam')?.value || 'Half-Yearly';
    const uid = document.getElementById('smk-student')?.value;
    const stu = this.students.find(s => s.session === this.session && s.uid === uid);
    const box = document.getElementById('single-student-mark-grid');
    if (!box) return;

    if (!stu) {
      box.innerHTML = `<p class="text-center py-4 text-slate-400 text-sm">এই শ্রেণীতে কোনো শিক্ষার্থী পাওয়া যায়নি।</p>`;
      return;
    }

    const subs = this.getEffectiveSubjectsForStudent(stu);
    const rows = subs.map(sub => {
      const mkId = `${this.session}_${exam}_${stu.uid}_${sub.code}`;
      const saved = this.marks.find(m => m.id === mkId) || { cq: '', mcq: '', prac: '' };
      const hasEntry = saved.cq !== '' || saved.mcq !== '' || saved.prac !== '';
      const res = this.evaluateSubjectMark(sub, saved.cq, saved.mcq, saved.prac);
      const isOpt = sub.isOptionalAllowed && this.getStudentOptionalCode(stu) === sub.code;

      const cqPass = this.getPartLimit(sub, 'cq');
      const mcqPass = this.getPartLimit(sub, 'mcq');
      const pracPass = this.getPartLimit(sub, 'prac');

      return `
        <tr data-subid="${sub.id}" data-subcode="${sub.code}">
          <td class="font-mono font-bold text-center">${sub.code}</td>
          <td class="font-semibold">
            ${sub.name}
            ${isOpt ? '<span class="bg-amber-500/20 text-amber-700 px-1.5 py-0.5 rounded text-[10px] font-bold ml-1">৪র্থ বিষয়</span>' : ''}
          </td>
          <td class="text-center text-[11px] font-semibold text-slate-500">
            লিখিত:${sub.cq}(${this.partPassText(sub, 'cq')}) | MCQ:${sub.mcq}(${this.partPassText(sub, 'mcq')}) | Prac:${sub.prac}(${this.partPassText(sub, 'prac')})
          </td>
          <td class="text-center">
            <input type="number" min="0" max="${sub.cq}" data-max="${sub.cq}" data-pass="${cqPass}" data-label="${sub.name} লিখিত" value="${saved.cq}"
              ${sub.cq === 0 ? 'disabled' : ''}
              oninput="App.onStrictMarkInput(this, 'single')" onkeydown="App.handleEnterKeyNav(event, '#single-stu-mark-table')"
              class="smk-cq w-20 modern-input text-center font-extrabold" placeholder="0-${sub.cq}" />
          </td>
          <td class="text-center">
            <input type="number" min="0" max="${sub.mcq}" data-max="${sub.mcq}" data-pass="${mcqPass}" data-label="${sub.name} MCQ" value="${saved.mcq}"
              ${sub.mcq === 0 ? 'disabled' : ''}
              oninput="App.onStrictMarkInput(this, 'single')" onkeydown="App.handleEnterKeyNav(event, '#single-stu-mark-table')"
              class="smk-mcq w-20 modern-input text-center font-extrabold" placeholder="0-${sub.mcq}" />
          </td>
          <td class="text-center">
            <input type="number" min="0" max="${sub.prac}" data-max="${sub.prac}" data-pass="${pracPass}" data-label="${sub.name} ব্যবহারিক" value="${saved.prac}"
              ${sub.prac === 0 ? 'disabled' : ''}
              oninput="App.onStrictMarkInput(this, 'single')" onkeydown="App.handleEnterKeyNav(event, '#single-stu-mark-table')"
              class="smk-prac w-20 modern-input text-center font-extrabold" placeholder="0-${sub.prac}" />
          </td>
          <td class="smk-total text-center font-extrabold">${hasEntry ? res.total : '-'}</td>
          <td class="smk-lg text-center">
            ${!hasEntry ? '-' : this.evalBadgeHTML(res, sub, this.getPairStatusForEntry(stu, exam, sub, saved))}
          </td>
        </tr>
      `;
    }).join('');

    box.innerHTML = `
      <table class="w-full text-xs border-collapse formal-table" id="single-stu-mark-table">
        <thead>
          <tr>
            <th>কোড</th>
            <th>বিষয়ের নাম</th>
            <th>পূর্ণমান ও পাস লিমিট</th>
            <th>লিখিত</th>
            <th>MCQ</th>
            <th>ব্যবহারিক</th>
            <th>প্রাপ্ত মোট</th>
            <th>গ্রেড ও স্ট্যাটাস</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    `;
  },

  async saveSingleStudentMarks() {
    if (!(await this.checkAdminPin())) return;
    const exam = document.getElementById('smk-exam').value;
    const uid = document.getElementById('smk-student').value;
    if (!uid) return;

    const items = [];
    document.querySelectorAll('#single-stu-mark-table tbody tr').forEach(tr => {
      const sub = this.subjects.find(s => s.id === tr.dataset.subid);
      const subCode = tr.dataset.subcode;
      const cq = tr.querySelector('.smk-cq').value;
      const mcq = tr.querySelector('.smk-mcq').value;
      const prac = tr.querySelector('.smk-prac').value;
      if (sub && (cq !== '' || mcq !== '' || prac !== '')) {
        items.push({
          id: `${this.session}_${exam}_${uid}_${subCode}`,
          session: this.session,
          exam,
          uid,
          subCode,
          cq: Math.min(sub.cq, Math.max(0, Number(cq || 0))),
          mcq: Math.min(sub.mcq, Math.max(0, Number(mcq || 0))),
          prac: Math.min(sub.prac, Math.max(0, Number(prac || 0)))
        });
      }
    });
    await this.db.bulkPut('marks', items);
    this.marks = await this.db.getAll('marks');
    this.loadSingleStudentMarks();
    this.syncAllUI();
    this.toast('শিক্ষার্থীর সকল বিষয়ের নম্বর সফলভাবে সংরক্ষিত ও সিঙ্ক হয়েছে!');
  },

  /* ==================== ধাপ ৪: বিষয় এডিট + পাস-রুল ব্লক (বিষয় মেলানো) ==================== */
  _cfgEditing: false,      // কোনো বিষয়ের সারি এডিট মোডে আছে কি
  _cfgEditId: null,
  _blkForm: { range: '6-7-8', name: '', rule: 'total', sel: new Set() },   // "নতুন ব্লক" ফর্মের অবস্থা (রি-রেন্ডারেও থাকে)

  /* ---------- ব্লক সংক্রান্ত হেল্পার ---------- */
  /** ব্লকের পাস-নিয়ম। পুরোনো ডাটায় passRule না থাকলে: বাংলা = অংশভিত্তিক, বাকি সব = সমন্বিত মোট */
  getBlockRule(sub) {
    if (sub && BLOCK_RULES[sub.passRule]) return sub.passRule;
    return sub && sub.pairGroup === 'BANGLA' ? 'partwise' : 'total';
  },
  getBlockName(sub) {
    if (sub && sub.blockName) return sub.blockName;
    if (!sub || !sub.pairGroup) return '';
    return sub.pairGroup === 'BANGLA' ? 'বাংলা' : sub.pairGroup === 'ENGLISH' ? 'ইংরেজি' : sub.pairGroup;
  },
  _clsKey(sub) { return (sub && sub.classes ? sub.classes : []).join('-'); },
  _blockKey(sub) { return `${sub.pairGroup}@${this._clsKey(sub)}`; },
  _codeCmp(a, b) {
    const x = Number(a.code), y = Number(b.code);
    if (Number.isFinite(x) && Number.isFinite(y) && x !== y) return x - y;
    return String(a.code).localeCompare(String(b.code));
  },

  /** সব ব্লক: একই pairGroup + একই শ্রেণী-পরিসরের বিষয়গুলো একটি ব্লক */
  getBlocks() {
    const map = new Map();
    this.subjects.forEach(s => {
      if (!s.pairGroup) return;
      const k = this._blockKey(s);
      if (!map.has(k)) map.set(k, { key: k, pairGroup: s.pairGroup, classes: s.classes || [], members: [] });
      map.get(k).members.push(s);
    });
    const arr = [...map.values()];
    arr.forEach(b => {
      b.members.sort((a, c) => this._codeCmp(a, c));
      b.name = this.getBlockName(b.members[0]);     // নিয়ম/নাম সবসময় সবচেয়ে ছোট কোডের সদস্য থেকে (নির্ণায়ক)
      b.rule = this.getBlockRule(b.members[0]);
    });
    return arr.sort((a, b) => (a.classes[0] - b.classes[0]) || this._codeCmp(a.members[0], b.members[0]));
  },
  getBlockOf(sub) {
    if (!sub || !sub.pairGroup) return null;
    const k = this._blockKey(sub);
    return this.getBlocks().find(b => b.key === k) || null;
  },
  getBlockByKey(key) { return this.getBlocks().find(b => b.key === key) || null; },

  /** ব্লকের নিয়মের বর্ণনা (এন্ট্রি স্ক্রিনের ব্যানার ও ব্লক-কার্ডে ব্যবহৃত) */
  blockRuleTextBn(members, rule, name) {
    const sum = k => members.reduce((a, x) => a + this._n(x[k]), 0);
    const mCq = sum('cq'), mMcq = sum('mcq'), mPrac = sum('prac');
    const full = mCq + mMcq + mPrac;
    const lim = v => this.getPassMarkLimit(v);
    const names = members.map(x => x.name).join(' + ');
    if (rule === 'each') {
      return `${name} (${names}) একটি ব্লক — সমন্বিত একটি GP/গ্রেড। তবে প্রতিটি বিষয়ে আলাদাভাবে পাস করতে হবে (প্রতিটির লিখিত/MCQ/ব্যবহারিক তার নিজস্ব পাস-পদ্ধতিতে); কোনো একটিতে ফেল করলে পুরো ${name} ফেল।`;
    }
    if (rule === 'partwise' && (mMcq > 0 || mPrac > 0)) {
      return `${name} (${names}) একটি সমন্বিত বিষয়: লিখিত যোগফল ${mCq}-এ কমপক্ষে ${lim(mCq)}` +
        (mMcq > 0 ? `, MCQ যোগফল ${mMcq}-এ কমপক্ষে ${lim(mMcq)}` : '') +
        (mPrac > 0 ? `, ব্যবহারিক যোগফল ${mPrac}-এ কমপক্ষে ${lim(mPrac)}` : '') +
        ' পেলে পাস। এক বিষয়ে আলাদা পাস বাধ্যতামূলক নয়।';
    }
    return `${name} (${names}) একটি সমন্বিত বিষয়: মোট ${full}-এ কমপক্ষে ${lim(full)} (৩৩%) পেলে পাস। এক বিষয়ে কম হলেও অন্যটি দিয়ে পূরণ হলে চলবে।`;
  },

  /** ব্লকের কোনো বিষয় কোনো একটি শিক্ষার্থী-প্রসঙ্গে (শ্রেণী-পরিসর + বিভাগ) প্রযোজ্য কি */
  _blockContexts(members) {
    const classes = members[0].classes || [];
    const ctxGroups = classes.some(c => ['6', '7', '8'].includes(String(c))) ? ['General'] : ['Science', 'Humanities', 'Business Studies'];
    return ctxGroups.map(g => ({ group: g, count: members.filter(m => m.group === 'ALL' || m.group === g).length }));
  },

  /* ---------- অংশ-পর্যায়ের পাস-পদ্ধতি: লিখিত / MCQ / ব্যবহারিক আলাদা না সমন্বয়ে ---------- */
  /** বিষয়ে সংরক্ষিত পদ্ধতি (পুরোনো ডাটায় না থাকলে আগের মতোই "আলাদা আলাদা") */
  getPartRule(sub) { return sub && PART_RULES[sub.partRule] ? sub.partRule : 'separate'; },

  /** আসলে কার্যকর পদ্ধতি: ব্লকের সদস্য হলে শুধু "প্রতিটিতে আলাদা পাস" ব্লকে বিষয়ের নিজস্ব পদ্ধতি চলে;
   *  অংশভিত্তিক/সমন্বিত-মোট ব্লকে ব্লকের নিয়মই চূড়ান্ত, তাই সেখানে আগের মতো "আলাদা আলাদা" ধরা হয়। */
  getEffectivePartRule(sub) {
    if (!sub) return 'separate';
    if (sub.pairGroup && this.getBlockRule(sub) !== 'each') return 'separate';
    return this.getPartRule(sub);
  },
  _partMax(sub) { return { cq: this._n(sub.cq), mcq: this._n(sub.mcq), prac: this._n(sub.prac) }; },

  /** পদ্ধতি অনুযায়ী অংশের গ্রুপ (শুধু যে অংশের পূর্ণমান ০-এর বেশি) */
  getPartGroups(sub, rule) {
    const mx = this._partMax(sub);
    const r = PART_RULES[rule] ? rule : this.getEffectivePartRule(sub);
    return PART_RULES[r].groups.map(g => g.filter(p => mx[p] > 0)).filter(g => g.length);
  },

  /** কোনো অংশে আলাদা ন্যূনতম পাস-নম্বর (সমন্বয়ের গ্রুপে থাকলে আলাদা সীমা নেই = ০) */
  getPartLimit(sub, part) {
    const mx = this._partMax(sub);
    const g = this.getPartGroups(sub).find(x => x.includes(part));
    return g && g.length > 1 ? 0 : this.getPassMarkLimit(mx[part]);
  },
  /** এন্ট্রি-স্ক্রিনের লেবেলে দেখানোর লেখা: সংখ্যা, অথবা সমন্বয়ে হলে "সমন্বয়ে" */
  partPassText(sub, part) {
    const g = this.getPartGroups(sub).find(x => x.includes(part));
    return g && g.length > 1 ? 'সমন্বয়ে' : this.getPassMarkLimit(this._partMax(sub)[part]);
  },

  /** একটি বিষয়ের (অংশ-পদ্ধতি অনুযায়ী) পাস/ফেল মূল্যায়ন। নম্বর পূর্ণমানে ছেঁটে ধরা হয়। */
  evaluatePartRule(sub, cq, mcq, prac) {
    const mx = this._partMax(sub);
    const val = {
      cq: Math.min(mx.cq, this._n(cq)),
      mcq: Math.min(mx.mcq, this._n(mcq)),
      prac: Math.min(mx.prac, this._n(prac))
    };
    const flags = { cq: true, mcq: true, prac: true };
    const failed = [];
    this.getPartGroups(sub).forEach(g => {
      const full = g.reduce((a, p) => a + mx[p], 0);
      const got = g.reduce((a, p) => a + val[p], 0);
      const ok = got >= this.getPassMarkLimit(full);
      g.forEach(p => { flags[p] = ok; });
      if (!ok) failed.push(g.length > 1 ? `${g.map(p => PART_NAMES_BN[p]).join('+')} সমন্বিত` : PART_NAMES_BN[g[0]]);
    });
    const total = val.cq + val.mcq + val.prac;
    return {
      passed: failed.length === 0, cqPass: flags.cq, mcqPass: flags.mcq, pracPass: flags.prac,
      failReason: failed.join(', '), total, full: mx.cq + mx.mcq + mx.prac
    };
  },

  /** পদ্ধতির বর্ণনা (কনফিগ স্ক্রিন, এন্ট্রি ব্যানার ও লাইভ প্রিভিউয়ে) — max = {cq, mcq, prac} */
  partRuleTextBn(max, rule) {
    const mx = { cq: this._n(max.cq), mcq: this._n(max.mcq), prac: this._n(max.prac) };
    const groups = PART_RULES[PART_RULES[rule] ? rule : 'separate'].groups.map(g => g.filter(p => mx[p] > 0)).filter(g => g.length);
    if (!groups.length) return '';
    const bits = groups.map(g => {
      const full = g.reduce((a, p) => a + mx[p], 0);
      const lim = this.getPassMarkLimit(full);
      return g.length > 1
        ? `${g.map(p => PART_NAMES_BN[p]).join(' + ')} মিলিয়ে ${full}-এ কমপক্ষে ${lim} (সমন্বয়ে)`
        : `${PART_NAMES_BN[g[0]]} ${full}-এ কমপক্ষে ${lim} (আলাদা)`;
    });
    return bits.join('; ') + (groups.length > 1 ? ' — সব শর্ত পূরণ হলেই পাস।' : ' পেলে পাস।');
  },

  /** লাইভ ফর্ম: নতুন বিষয় যোগের ফর্মে পদ্ধতির প্রিভিউ */
  onPartRuleFormChange() {
    this._mountPartRulePicker();
    const g = id => Number(document.getElementById(id)?.value) || 0;
    const rule = this._pickVal('sub-partrule', 'separate');
    const h = document.getElementById('sub-partrule-hint');
    if (h) h.textContent = this.partRuleTextBn({ cq: g('sub-cq'), mcq: g('sub-mcq'), prac: g('sub-prac') }, rule);
  },

  _partRuleOptions(sel) {
    return Object.keys(PART_RULES).map(k => `<option value="${k}" ${k === sel ? 'selected' : ''}>${PART_RULES[k].label}</option>`).join('');
  },

  /* ---------- পাস পদ্ধতি বাছাইয়ের আধুনিক কার্ড (ড্রপডাউনের বদলে; বাছাইয়ের মান ও নিয়ম আগের হুবহু) ---------- */
  /** প্রতিটি পদ্ধতির এক লাইনের বর্ণনা (কার্ডের নিচে) */
  _partRuleDesc(k) {
    return {
      separate: 'লিখিত, MCQ, ব্যবহারিক — প্রতিটিতে আলাদা ৩৩%',
      cq_mcq: 'লিখিত + MCQ মিলিয়ে ৩৩%; ব্যবহারিক আলাদা',
      cq_prac: 'লিখিত + ব্যবহারিক মিলিয়ে ৩৩%; MCQ আলাদা',
      mcq_prac: 'MCQ + ব্যবহারিক মিলিয়ে ৩৩%; লিখিত আলাদা',
      all: 'সব অংশ মিলিয়ে মোট নম্বরে ৩৩%'
    }[k] || '';
  },

  /** অংশের গ্রুপগুলো ছোট ছোট রঙিন চিপে আঁকা: সমন্বয়ের অংশগুলো একই ক্যাপসুলে "+" দিয়ে জোড়া থাকে।
   *  max দিলে শুধু যে অংশের পূর্ণমান ০-এর বেশি সেগুলো দেখায়। */
  _partRuleViz(rule, max) {
    const key = PART_RULES[rule] ? rule : 'separate';
    let groups = PART_RULES[key].groups;
    if (max) {
      const f = groups.map(g => g.filter(p => this._n(max[p]) > 0)).filter(g => g.length);
      if (f.length) groups = f;
    }
    return groups.map(g => {
      const chips = g.map(p => `<span class="pr-chip pr-${p}">${PART_NAMES_BN[p]}</span>`).join('<span class="pr-plus" aria-hidden="true">+</span>');
      return `<span class="pr-grp${g.length > 1 ? ' pr-grp-join' : ''}">${chips}</span>`;
    }).join('');
  },

  /** বাছাই-কার্ডের সারি। name = রেডিও-গ্রুপের নাম; changeJs = বাছাই বদলালে চলবে (inline কোড) */
  partRulePickerHtml(name, selected, changeJs) {
    const sel = PART_RULES[selected] ? selected : 'separate';
    const cards = Object.keys(PART_RULES).map(k => `
      <label class="pr-opt" title="${this.esc(PART_RULES[k].label)}">
        <input type="radio" name="${name}" value="${k}" ${k === sel ? 'checked' : ''} onchange="${changeJs}">
        <span class="pr-card">
          <span class="pr-check" aria-hidden="true">✓</span>
          <span class="pr-title">${this.esc(PART_RULES[k].short)}</span>
          <span class="pr-viz">${this._partRuleViz(k)}</span>
          <span class="pr-desc">${this._partRuleDesc(k)}</span>
        </span>
      </label>`).join('');
    return `<div class="pr-picker">${cards}</div>`;
  },

  /** শ্রেণী-পরিসরের মতো অল্প বিকল্পের জন্য সেগমেন্টেড বাছাই */
  _segPickerHtml(name, items, selected, changeJs) {
    return `<div class="pr-seg">${items.map(([v, t]) => `
      <label><input type="radio" name="${name}" value="${v}" ${v === selected ? 'checked' : ''} onchange="${changeJs}"><span>${t}</span></label>`).join('')}</div>`;
  },

  /** কার্ড/সেগমেন্ট বক্স (id দেওয়া মোড়ক) থেকে বাছাই করা মান পড়া; না পেলে fallback */
  _pickVal(id, fallback) {
    const el = document.getElementById(id);
    if (!el) return fallback;
    const r = el.querySelector('input[type="radio"]:checked');
    if (r) return r.value;
    return (typeof el.value === 'string' && el.value !== '') ? el.value : fallback;
  },

  /** নতুন-বিষয় ফর্মের পাস-পদ্ধতি কার্ড (index.html-এ খালি বাক্স থাকে; এখানে একবার আঁকা হয়) */
  _mountPartRulePicker() {
    const host = document.getElementById('sub-partrule');
    if (!host || host.querySelector('.pr-picker')) return;
    host.innerHTML = this.partRulePickerHtml('sub-partrule-r', 'separate', 'App.onPartRuleFormChange()');
  },

  /** কোনো বিষয়ে পদ্ধতি বসানো (নতুন অবজেক্ট; পুরোনোটি বদলায় না) */
  _withPartRule(sub, rule) {
    return { ...sub, classes: [...sub.classes], cfgV: 2, partRule: PART_RULES[rule] ? rule : 'separate' };
  },

  /** জীবন্ত রঙ: সমন্বয়ের গ্রুপে থাকা অংশগুলো একসাথে ফেল হলে লাল দেখানো */
  _paintGroupedParts(tr, prefix, sub, res, anyVal) {
    if (!tr || !sub) return;
    this.getPartGroups(sub).forEach(g => {
      if (g.length < 2) return;
      g.forEach(p => {
        const el = tr.querySelector(`.${prefix}-${p}`);
        if (!el) return;
        const bad = !!(anyVal && res && res[p + 'Pass'] === false);
        el.classList.toggle('border-rose-500', bad);
        el.classList.toggle('text-rose-600', bad);
      });
    });
  },

  /* ---------- সারণি রেন্ডার (এডিটযোগ্য) ---------- */
  renderSubjectConfigTable(force) {
    this._mountPartRulePicker();
    if (document.getElementById('sub-partrule-hint') && !document.getElementById('sub-partrule-hint').textContent) this.onPartRuleFormChange();
    const box = document.getElementById('subject-config-table');
    if (!box) return;
    if (this._cfgEditing) {
      if (this.activeTab !== 'subjects') { this._cfgEditing = false; this._cfgEditId = null; }
      else if (!force) return;                       // এডিট চলাকালীন অন্য আপডেটে অসম্পূর্ণ এডিট মুছে যাবে না
    }
    const esc = v => this.esc(v);
    const editId = this._cfgEditing ? this._cfgEditId : null;

    const rows = this.subjects.map(s => {
      const blk = s.pairGroup
        ? `<span class="bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded text-[10px] font-bold ml-1">🧩 ${esc(this.getBlockName(s))} • ${BLOCK_RULES[this.getBlockRule(s)].label}</span>`
        : '';
      const grp = `${GROUP_LABELS_BN[s.group] || esc(s.group)} ${blk}`;
      const blockLocked = !!(s.pairGroup && this.getBlockRule(s) !== 'each');      // ব্লকের নিয়মই চূড়ান্ত
      if (s.id === editId) {
        const inp = (id, v) => `<input type="number" id="${id}" min="0" max="100" value="${v}" oninput="App.onCfgEditInput()" onkeydown="if(event.key==='Enter'){event.preventDefault();App.saveEditSubject();}" class="modern-input text-center w-16 px-1 font-extrabold" />`;
        return `
          <tr class="bg-amber-50 dark:bg-slate-800/70">
            <td class="font-mono font-bold text-center">${esc(s.code)}</td>
            <td><input type="text" id="cfg-e-name" value="${esc(s.name)}" maxlength="80" onkeydown="if(event.key==='Enter'){event.preventDefault();App.saveEditSubject();}" class="modern-input w-full font-semibold" /></td>
            <td class="text-center">${esc(s.classes.join(', '))}</td>
            <td>${grp}</td>
            <td class="text-center">${inp('cfg-e-cq', s.cq)}<div id="cfg-e-cqp" class="text-[10px] text-slate-500"></div></td>
            <td class="text-center">${inp('cfg-e-mcq', s.mcq)}<div id="cfg-e-mcqp" class="text-[10px] text-slate-500"></div></td>
            <td class="text-center">${inp('cfg-e-prac', s.prac)}<div id="cfg-e-pracp" class="text-[10px] text-slate-500"></div></td>
            <td id="cfg-e-total" class="text-center font-extrabold text-blue-700">${s.cq + s.mcq + s.prac}</td>
            <td class="text-[10px] text-slate-500">${blockLocked
              ? 'ব্লকের নিয়ম প্রযোজ্য (ব্লক বিল্ডারে বদলান)'
              : '↓ নিচের বাক্সে বাছুন'}</td>
            <td class="text-center whitespace-nowrap">
              <button onclick="App.saveEditSubject()" class="bg-emerald-600 text-white font-bold px-2.5 py-1 rounded-lg">✔ সেভ</button>
              <button onclick="App.cancelEditSubject()" class="bg-slate-300 text-slate-800 font-bold px-2.5 py-1 rounded-lg ml-1">✕ বাতিল</button>
            </td>
          </tr>${blockLocked ? '' : `
          <tr class="pr-edit-row">
            <td colspan="10">
              <div class="pr-edit-box">
                <div class="pr-head-title" id="cfg-e-rule-label">🎯 পাস পদ্ধতি (লিখিত / MCQ / ব্যবহারিক)</div>
                <div id="cfg-e-rule" role="group" aria-labelledby="cfg-e-rule-label">${this.partRulePickerHtml('cfg-e-rule-r', this.getPartRule(s), 'App.onCfgEditInput()')}</div>
                <div id="cfg-e-rulehint" class="pr-hint"></div>
              </div>
            </td>
          </tr>`}`;
      }
      return `
        <tr>
          <td class="font-mono font-bold text-center">${esc(s.code)}</td>
          <td class="font-semibold">${esc(s.name)}</td>
          <td class="text-center">${esc(s.classes.join(', '))}</td>
          <td>${grp}</td>
          <td class="text-center">${s.cq} (পাস: ${this.partPassText(s, 'cq')})</td>
          <td class="text-center">${s.mcq} (পাস: ${this.partPassText(s, 'mcq')})</td>
          <td class="text-center">${s.prac} (পাস: ${this.partPassText(s, 'prac')})</td>
          <td class="text-center font-extrabold text-blue-700">${s.cq + s.mcq + s.prac}</td>
          <td class="text-[11px]">${blockLocked
            ? '<span class="text-slate-500">ব্লকের নিয়ম প্রযোজ্য</span>'
            : `<span class="pr-viz pr-viz-sm" title="${this.esc(PART_RULES[this.getPartRule(s)].label)}"><span class="sr-only">${PART_RULES[this.getPartRule(s)].short}</span>${this._partRuleViz(this.getPartRule(s), this._partMax(s))}</span>`}</td>
          <td class="text-center whitespace-nowrap">
            <button data-sid="${esc(s.id)}" onclick="App.startEditSubject(this.dataset.sid)" class="text-blue-600 font-bold hover:underline">✏️ এডিট</button>
            <button data-sid="${esc(s.id)}" onclick="App.deleteSubject(this.dataset.sid)" class="text-rose-500 font-bold hover:underline ml-2">মুছুন</button>
          </td>
        </tr>`;
    }).join('');

    const PB = this._prBulk || (this._prBulk = { range: 'all', rule: 'cq_mcq' });
    box.innerHTML = `
      <div class="pr-bulk">
        <div>
          <div class="pr-head-title">🎯 লিখিত / MCQ / ব্যবহারিক — পাস পদ্ধতি</div>
          <p class="pr-head-sub">প্রতিটি বিষয়ের সারিতে ✏️ এডিট চেপে "পাস পদ্ধতি" বাছুন: অংশগুলো <b>আলাদা আলাদা</b> পাস করতে হবে, নাকি <b>মিলিয়ে (সমন্বয়ে)</b> ৩৩% হলেই চলবে। অনেক বিষয়ে একই পদ্ধতি দিতে চাইলে নিচের বাক্স ব্যবহার করুন।</p>
        </div>
        <div id="pr-bulk-rule" role="group" aria-label="পাস পদ্ধতি">${this.partRulePickerHtml('pr-bulk-rule-r', PB.rule, 'App._prBulk.rule = this.value')}</div>
        <div class="pr-bulk-bar">
          <div class="pr-bulk-who">
            <span>প্রয়োগ হবে:</span>
            <div id="pr-bulk-range" role="group" aria-label="শ্রেণী-পরিসর">${this._segPickerHtml('pr-bulk-range-r', [['all', 'সব শ্রেণী'], ['6-7-8', '৬ষ্ঠ - ৮ম'], ['9-10', '৯ম - ১০ম']], PB.range, 'App._prBulk.range = this.value')}</div>
          </div>
          <button onclick="App.applyPartRuleBulk()" class="bg-amber-600 hover:bg-amber-500 text-white font-bold px-4 py-2 rounded-xl text-xs shadow-sm">একসাথে প্রয়োগ করুন</button>
        </div>
      </div>
      <table class="w-full text-xs border-collapse formal-table">
        <thead>
          <tr>
            <th>কোড</th>
            <th>বিষয়ের নাম</th>
            <th>শ্রেণীসমূহ</th>
            <th>বিভাগ / ব্লক</th>
            <th>লিখিত (পাস)</th>
            <th>MCQ (পাস)</th>
            <th>ব্যবহারিক (পাস)</th>
            <th>মোট পূর্ণমান</th>
            <th>পাস পদ্ধতি</th>
            <th>অ্যাকশন</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    `;
    if (editId) this.onCfgEditInput();
    this.renderBlockBuilder();
  },

  startEditSubject(id) {
    if (!this.subjects.some(s => s.id === id)) return;
    this._cfgEditing = true;
    this._cfgEditId = id;
    this.renderSubjectConfigTable(true);
    const el = document.getElementById('cfg-e-name');
    if (el) { el.focus(); el.select(); }
  },

  cancelEditSubject() {
    this._cfgEditing = false;
    this._cfgEditId = null;
    this.renderSubjectConfigTable(true);
  },

  /** একাধিক বিষয়ে একসাথে একই পাস-পদ্ধতি বসানো */
  async applyPartRuleBulk() {
    const PB = this._prBulk || { range: 'all', rule: 'separate' };
    const range = this._pickVal('pr-bulk-range', PB.range);
    const rule = this._pickVal('pr-bulk-rule', PB.rule);
    if (!PART_RULES[rule]) return this.toast('একটি পাস পদ্ধতি বেছে নিন।', 'error');
    const targets = this.subjects.filter(s => range === 'all' || this._clsKey(s) === range);
    if (!targets.length) return this.toast('এই শ্রেণী-পরিসরে কোনো বিষয় নেই।', 'error');
    const changed = targets.filter(s => this.getPartRule(s) !== rule);
    if (!changed.length) return this.toast('সব বিষয়ে এই পদ্ধতিই আগে থেকে আছে।');
    const msg = `${changed.length}টি বিষয়ে পাস পদ্ধতি হবে:\n"${PART_RULES[rule].label}"\n\n` +
      'আগে থেকে নম্বর দেওয়া থাকলে ফলাফল নতুন নিয়মে হিসাব হবে (নম্বর বদলাবে না)। ' +
      'যে বিষয়গুলো "অংশভিত্তিক" বা "সমন্বিত মোট" ব্লকের সদস্য, সেখানে ব্লকের নিয়মই চলবে।\n\nচালিয়ে যাবেন?';
    if (!(await this.confirmBox(msg, { title: 'পাস পদ্ধতি একসাথে প্রয়োগ', icon: '🎯', confirmText: 'হ্যাঁ, প্রয়োগ করুন' }))) return;
    if (!(await this.checkAdminPin())) return;
    await this.db.bulkPut('subjects', changed.map(s => this._withPartRule(s, rule)));
    await this._afterSubjectChange();
    this.toast(`${changed.length}টি বিষয়ে পাস পদ্ধতি বদলানো হয়েছে।`);
  },

  /** এডিট-সারিতে টাইপ করার সময় মোট ও পাস-মার্ক লাইভ দেখানো */
  onCfgEditInput() {
    const v = id => { const x = Number(document.getElementById(id)?.value); return Number.isFinite(x) && x > 0 ? x : 0; };
    const cq = v('cfg-e-cq'), mcq = v('cfg-e-mcq'), prac = v('cfg-e-prac');
    const t = document.getElementById('cfg-e-total'); if (t) t.textContent = cq + mcq + prac;
    const ruleKey = this._pickVal('cfg-e-rule', 'separate');
    const grp = PART_RULES[PART_RULES[ruleKey] ? ruleKey : 'separate'].groups.map(g => g.filter(p => ({ cq, mcq, prac })[p] > 0)).filter(g => g.length);
    [['cfg-e-cqp', cq, 'cq'], ['cfg-e-mcqp', mcq, 'mcq'], ['cfg-e-pracp', prac, 'prac']].forEach(([id, val, part]) => {
      const el = document.getElementById(id); if (!el) return;
      const g = grp.find(x => x.includes(part));
      el.textContent = val <= 0 ? '' : (g && g.length > 1 ? 'সমন্বয়ে' : `পাস: ${this.getPassMarkLimit(val)}`);
    });
    const hint = document.getElementById('cfg-e-rulehint');
    if (hint) hint.textContent = this.partRuleTextBn({ cq, mcq, prac }, ruleKey);
  },

  /** কোনো বিষয়ের (শ্রেণী ও বিভাগ অনুযায়ী) সংরক্ষিত নম্বর এন্ট্রিগুলো */
  _marksAffectedBy(sub) {
    const classes = (sub.classes || []).map(String);
    return this.marks.filter(m => {
      if (String(m.subCode) !== String(sub.code)) return false;
      const stu = this.students.find(s => s.session === m.session && s.uid === m.uid);
      if (!stu || !classes.includes(String(stu.cls))) return false;
      return sub.group === 'ALL' || sub.group === stu.group;
    });
  },

  async saveEditSubject() {
    const sub = this.subjects.find(s => s.id === this._cfgEditId);
    if (!sub) { this.cancelEditSubject(); return; }
    const name = (document.getElementById('cfg-e-name')?.value || '').trim();
    const read = id => { const raw = String(document.getElementById(id)?.value ?? '').trim(); return raw === '' ? 0 : Number(raw); };
    const cq = read('cfg-e-cq'), mcq = read('cfg-e-mcq'), prac = read('cfg-e-prac');

    if (!name) return this.toast('বিষয়ের নাম ফাঁকা রাখা যাবে না।', 'error');
    for (const [label, val] of [['লিখিত/CQ', cq], ['MCQ', mcq], ['ব্যবহারিক', prac]]) {
      if (!Number.isInteger(val) || val < 0 || val > 100) return this.toast(`${label}-এর পূর্ণমান ০ থেকে ১০০-এর মধ্যে একটি পূর্ণসংখ্যা হতে হবে।`, 'error');
    }
    if (cq + mcq + prac <= 0) return this.toast('অন্তত একটি অংশে পূর্ণমান ০-এর বেশি দিতে হবে।', 'error');

    const marksChanged = cq !== sub.cq || mcq !== sub.mcq || prac !== sub.prac;
    const pickedRule = this._pickVal('cfg-e-rule', null);
    const rule = (pickedRule && PART_RULES[pickedRule]) ? pickedRule : this.getPartRule(sub);
    const ruleChanged = rule !== this.getPartRule(sub);
    const nothing = !marksChanged && !ruleChanged && name === sub.name;
    if (nothing) { this.cancelEditSubject(); return; }

    // নম্বর এন্ট্রি আগে থেকে থাকলে প্রভাব জানিয়ে অনুমতি নেওয়া
    let toCap = [];
    if (marksChanged || ruleChanged) {
      const affected = this._marksAffectedBy(sub);
      toCap = marksChanged ? affected.filter(m => this._n(m.cq) > cq || this._n(m.mcq) > mcq || this._n(m.prac) > prac) : [];
      if (affected.length) {
        const msg = `এই বিষয়ে ${affected.length}টি নম্বর এন্ট্রি আগে থেকেই আছে। মানবন্টন বা পাস পদ্ধতি বদলালে ফলাফল ও গ্রেড নতুন নিয়মে হিসাব হবে (আগের নম্বর নিজে নিজে বদলাবে না)।` +
          (toCap.length ? `\n\n⚠ ${toCap.length}টি এন্ট্রির নম্বর নতুন পূর্ণমানের চেয়ে বেশি — চালিয়ে গেলে সেগুলো নতুন পূর্ণমানে ছেঁটে (কমিয়ে) দেওয়া হবে।` : '') +
          '\n\nচালিয়ে যাবেন?';
        if (!(await this.confirmBox(msg, { title: 'মানবন্টন পরিবর্তন', icon: '⚠️', confirmText: 'হ্যাঁ, পরিবর্তন করুন' }))) return;
      }
    }
    if (!(await this.checkAdminPin())) return;

    await this.db.put('subjects', { ...sub, classes: [...sub.classes], name, cq, mcq, prac, partRule: rule, cfgV: 2 });
    if (toCap.length) {
      await this.db.bulkPut('marks', toCap.map(m => ({
        ...m,
        cq: Math.min(cq, this._n(m.cq)), mcq: Math.min(mcq, this._n(m.mcq)), prac: Math.min(prac, this._n(m.prac))
      })));
    }
    this._cfgEditing = false;
    this._cfgEditId = null;
    await this._afterSubjectChange();
    this.toast(toCap.length ? `বিষয় আপডেট হয়েছে; ${toCap.length}টি বেশি নম্বর নতুন পূর্ণমানে ছাঁটা হয়েছে।` : 'বিষয় সফলভাবে আপডেট হয়েছে!');
  },

  /** বিষয়/ব্লক বদলের পর সব জায়গার তালিকা ও ড্রপডাউন সতেজ করা */
  async _afterSubjectChange() {
    this.subjects = await this.db.getAll('subjects');
    this.marks = await this.db.getAll('marks');
    const prevSub = document.getElementById('mk-subject')?.value;
    this.renderSubjectConfigTable(true);
    this.onMarkClassChange();                                   // বিষয়-ড্রপডাউন নতুন নামে সাজানো
    const subEl = document.getElementById('mk-subject');
    if (subEl && prevSub && [...subEl.options].some(o => o.value === prevSub)) { subEl.value = prevSub; this.refreshMarkEntryView(); }
    if (document.getElementById('stu-class') && !document.getElementById('stu-edit-id')?.value) this.populateOptionalSubjects();
    this.syncAllUI();
  },

  /* ---------- ব্লক বিল্ডার (বিষয় মেলানো) ---------- */
  renderBlockBuilder() {
    const box = document.getElementById('block-builder');
    if (!box) return;
    const esc = v => this.esc(v);
    const F = this._blkForm;
    const full = s => this._n(s.cq) + this._n(s.mcq) + this._n(s.prac);
    const ruleOpts = sel => Object.keys(BLOCK_RULES).map(k => `<option value="${k}" ${k === sel ? 'selected' : ''}>${BLOCK_RULES[k].label}</option>`).join('');
    const rangeLabel = key => key === '9-10' ? '৯ম - ১০ম শ্রেণী' : key === '6-7-8' ? '৬ষ্ঠ - ৮ম শ্রেণী' : key;
    const eligible = key => this.subjects
      .filter(s => !s.pairGroup && !s.isOptionalAllowed && this._clsKey(s) === key)
      .sort((a, b) => this._codeCmp(a, b));

    // নির্বাচন থেকে এমন বিষয় বাদ দেওয়া যা আর যোগ্য নয় (অন্য ডিভাইসে বদলে গেলে)
    const eligIds = new Set(eligible(F.range).map(s => s.id));
    F.sel.forEach(id => { if (!eligIds.has(id)) F.sel.delete(id); });

    const checklist = eligible(F.range).map(s => `
      <label class="flex items-center gap-2 p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 cursor-pointer text-[11px]">
        <input type="checkbox" value="${esc(s.id)}" ${F.sel.has(s.id) ? 'checked' : ''} onchange="App.onBlockFormToggle(this.value, this.checked)" />
        <span class="font-mono font-bold">${esc(s.code)}</span>
        <span class="font-semibold flex-1">${esc(s.name)}</span>
        <span class="text-slate-500">${full(s)} • ${GROUP_LABELS_BN[s.group] || esc(s.group)}</span>
      </label>`).join('') || '<p class="text-xs text-slate-400 col-span-full">এই শ্রেণী-পরিসরে ব্লকে যুক্ত করার মতো স্বাধীন বিষয় নেই।</p>';

    const blocks = this.getBlocks();
    const cards = blocks.map(b => {
      const add = eligible(b.members[0] ? this._clsKey(b.members[0]) : '');
      const chips = b.members.map(m => `
        <span class="inline-flex items-center gap-1 bg-indigo-50 dark:bg-slate-800 border border-indigo-200 dark:border-slate-600 rounded-lg px-2 py-1 text-[11px] font-semibold">
          <span class="font-mono font-bold">${esc(m.code)}</span> ${esc(m.name)} <span class="text-slate-500">(${full(m)})</span>
          <button data-key="${esc(b.key)}" data-sid="${esc(m.id)}" onclick="App.removeFromBlock(this.dataset.key, this.dataset.sid)" class="text-rose-500 font-extrabold ml-1" title="ব্লক থেকে সরান">✕</button>
        </span>`).join('');
      const ctx = this._blockContexts(b.members);
      const warn = ctx.every(c => c.count < 2)
        ? '<div class="text-[11px] font-bold text-amber-700">⚠ এই ব্লকের একাধিক বিষয় কোনো শিক্ষার্থীর একসাথে নেই — তাই কার্যকর হবে না।</div>' : '';
      return `
        <div class="border border-blue-200 dark:border-slate-700 rounded-xl p-3 bg-blue-50/40 dark:bg-slate-800/40 space-y-2">
          <div class="flex flex-wrap items-center gap-2">
            <span class="text-[10px] font-bold px-2 py-1 rounded bg-slate-200 dark:bg-slate-700">${rangeLabel(this._clsKey(b.members[0]))}</span>
            <input type="text" value="${esc(b.name)}" maxlength="40" data-key="${esc(b.key)}" onchange="App.renameBlock(this.dataset.key, this.value)" class="modern-input text-xs font-extrabold w-44" title="ব্লকের নাম" />
            <select data-key="${esc(b.key)}" onchange="App.setBlockRule(this.dataset.key, this.value)" class="modern-input text-xs font-bold" title="পাস-নিয়ম">${ruleOpts(b.rule)}</select>
            <button data-key="${esc(b.key)}" onclick="App.dissolveBlock(this.dataset.key)" class="ml-auto text-rose-600 font-bold text-xs hover:underline">🗑 ব্লক ভাঙুন</button>
          </div>
          <div class="flex flex-wrap gap-1.5">${chips}</div>
          <div class="text-[11px] text-sky-800 dark:text-sky-300 font-semibold">${esc(this.blockRuleTextBn(b.members, b.rule, b.name))}</div>
          ${warn}
          <div class="flex flex-wrap items-center gap-2">
            <select data-addsel="${esc(b.key)}" class="modern-input text-xs">
              <option value="">— ব্লকে বিষয় যোগ করুন —</option>
              ${add.map(s => `<option value="${esc(s.id)}">${esc(s.code)} - ${esc(s.name)} (${full(s)})</option>`).join('')}
            </select>
            <button data-key="${esc(b.key)}" onclick="App.addToBlock(this.dataset.key)" class="bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg">➕ যোগ করুন</button>
          </div>
        </div>`;
    }).join('') || '<p class="text-xs text-slate-400">এখনো কোনো ব্লক নেই।</p>';

    box.innerHTML = `
      <div class="border-t border-slate-200 dark:border-slate-800 pt-4 space-y-3">
        <div class="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h4 class="font-extrabold text-blue-900 dark:text-blue-300">🧩 বিষয় মেলানো ব্লক ও পাস-ফেল নিয়ম</h4>
            <p class="text-xs text-slate-500 max-w-3xl">একাধিক বিষয় একটি ব্লকে মিলিয়ে একটি সমন্বিত বিষয় (একটি GP/গ্রেড) বানান এবং কীভাবে পাস-ফেল ধরা হবে তা বেছে নিন। ব্লকের বাইরের বিষয়ে প্রতিটি অংশে আলাদা ৩৩% নিয়মই চলে। ৪র্থ (ঐচ্ছিক) বিষয় হওয়ার সুযোগ আছে এমন বিষয় ব্লকে যুক্ত করা যায় না।</p>
          </div>
          <button onclick="App.runBlockSelfTest()" class="bg-slate-700 hover:bg-slate-600 text-white text-xs font-bold px-3 py-2 rounded-xl" title="নমুনা ডাটায় পাস-ফেল হিসাব যাচাই (আপনার ডাটা বদলায় না)">🧪 স্বয়ং-পরীক্ষা চালান</button>
        </div>

        <div class="space-y-3">${cards}</div>

        <div class="border border-dashed border-blue-300 dark:border-slate-600 rounded-xl p-3 space-y-2.5">
          <div class="font-bold text-xs text-blue-900 dark:text-blue-300">➕ নতুন ব্লক তৈরি করুন</div>
          <div class="grid grid-cols-1 md:grid-cols-4 gap-2 text-xs items-end">
            <select id="blk-new-range" onchange="App.onBlockFormChange('range', this.value)" class="modern-input font-bold">
              <option value="6-7-8" ${F.range === '6-7-8' ? 'selected' : ''}>৬ষ্ঠ - ৮ম শ্রেণী</option>
              <option value="9-10" ${F.range === '9-10' ? 'selected' : ''}>৯ম - ১০ম শ্রেণী</option>
            </select>
            <input type="text" id="blk-new-name" value="${esc(F.name)}" maxlength="40" oninput="App.onBlockFormChange('name', this.value)" placeholder="ব্লকের নাম (যেমন: পদার্থ + রসায়ন)" class="modern-input font-bold" />
            <select id="blk-new-rule" onchange="App.onBlockFormChange('rule', this.value)" class="modern-input font-bold">${ruleOpts(F.rule)}</select>
            <button onclick="App.createBlock()" class="bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-extrabold rounded-xl px-3 py-2">🧩 ব্লক তৈরি করুন</button>
          </div>
          <p id="blk-new-hint" class="text-[11px] text-sky-800 dark:text-sky-300 font-semibold">${BLOCK_RULES[F.rule].hint}</p>
          <div class="text-[11px] font-bold text-slate-600 dark:text-slate-300">ব্লকে যুক্ত করার বিষয়গুলো টিক দিন (কমপক্ষে ২টি):</div>
          <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2">${checklist}</div>
        </div>
        <div id="blk-selftest-out"></div>
      </div>
    `;
  },

  onBlockFormChange(field, value) {
    const F = this._blkForm;
    if (field === 'range') { F.range = value; F.sel = new Set(); this.renderBlockBuilder(); return; }
    if (field === 'name') { F.name = value; return; }
    if (field === 'rule' && BLOCK_RULES[value]) {
      F.rule = value;
      const h = document.getElementById('blk-new-hint'); if (h) h.textContent = BLOCK_RULES[value].hint;
    }
  },
  onBlockFormToggle(id, checked) {
    if (checked) this._blkForm.sel.add(id); else this._blkForm.sel.delete(id);
  },

  /** ব্লকের সব সদস্যে একই নাম/নিয়ম বসানো (বা ব্লক সরানো) — নতুন অবজেক্ট লিখে, মূল অবজেক্ট বদলায় না */
  _withBlock(sub, pg, name, rule) {
    const { pairGroup, blockName, passRule, ...rest } = sub;
    const out = { ...rest, classes: [...sub.classes], cfgV: 2 };
    if (pg) { out.pairGroup = pg; out.blockName = name; out.passRule = rule; }
    return out;
  },

  async createBlock() {
    const F = this._blkForm;
    const name = F.name.trim();
    const subs = [...F.sel].map(id => this.subjects.find(s => s.id === id)).filter(Boolean);
    if (!name) return this.toast('ব্লকের একটি নাম দিন।', 'error');
    if (subs.length < 2) return this.toast('ব্লক বানাতে কমপক্ষে ২টি বিষয় টিক দিন।', 'error');
    if (subs.some(s => s.pairGroup || s.isOptionalAllowed || this._clsKey(s) !== F.range)) {
      this.renderBlockBuilder();
      return this.toast('নির্বাচিত বিষয়ের তালিকা বদলে গেছে — আবার নির্বাচন করুন।', 'error');
    }
    if (this._blockContexts(subs).every(c => c.count < 2)) {
      return this.toast('এই বিষয়গুলো কোনো শিক্ষার্থী একসাথে পড়ে না (ভিন্ন বিভাগের) — ব্লক বানানো যাবে না।', 'error');
    }
    if (!(await this.checkAdminPin())) return;
    const pg = 'BLK_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
    await this.db.bulkPut('subjects', subs.map(s => this._withBlock(s, pg, name, F.rule)));
    this._blkForm = { range: F.range, name: '', rule: F.rule, sel: new Set() };
    await this._afterSubjectChange();
    this.toast(`"${name}" ব্লক তৈরি হয়েছে (${subs.length}টি বিষয়)।`);
  },

  async renameBlock(key, value) {
    const b = this.getBlockByKey(key);
    const name = String(value || '').trim();
    if (!b) return;
    if (!name) { this.toast('ব্লকের নাম ফাঁকা রাখা যাবে না।', 'error'); this.renderBlockBuilder(); return; }
    if (name === b.name) return;
    await this.db.bulkPut('subjects', b.members.map(s => this._withBlock(s, s.pairGroup, name, this.getBlockRule(b.members[0]))));
    await this._afterSubjectChange();
    this.toast('ব্লকের নাম পরিবর্তন হয়েছে।');
  },

  async setBlockRule(key, rule) {
    const b = this.getBlockByKey(key);
    if (!b || !BLOCK_RULES[rule]) return;
    if (rule === b.rule) return;
    if (!(await this.checkAdminPin())) { this.renderBlockBuilder(); return; }
    await this.db.bulkPut('subjects', b.members.map(s => this._withBlock(s, s.pairGroup, b.name, rule)));
    await this._afterSubjectChange();
    this.toast(`"${b.name}" ব্লকের নিয়ম: ${BLOCK_RULES[rule].label}`);
  },

  async addToBlock(key) {
    const b = this.getBlockByKey(key);
    const sel = document.querySelector(`select[data-addsel="${key}"]`);
    const sid = sel ? sel.value : '';
    if (!b) return;
    if (!sid) return this.toast('যোগ করার বিষয়টি বেছে নিন।', 'error');
    const sub = this.subjects.find(s => s.id === sid);
    if (!sub || sub.pairGroup || sub.isOptionalAllowed || this._clsKey(sub) !== this._clsKey(b.members[0])) {
      this.renderBlockBuilder();
      return this.toast('বিষয়টি এই ব্লকে যোগ করা যাচ্ছে না।', 'error');
    }
    if (!(await this.checkAdminPin())) return;
    await this.db.put('subjects', this._withBlock(sub, b.pairGroup, b.name, b.rule));
    await this._afterSubjectChange();
    this.toast(`"${sub.name}" ব্লক "${b.name}"-এ যুক্ত হয়েছে।`);
  },

  async removeFromBlock(key, sid) {
    const b = this.getBlockByKey(key);
    if (!b) return;
    const sub = b.members.find(m => m.id === sid);
    if (!sub) return;
    if (b.members.length <= 2) {
      if (!(await this.confirmBox(`"${b.name}" ব্লকে মাত্র ২টি বিষয় আছে। একটি সরালে পুরো ব্লক ভেঙে দুটি বিষয়ই স্বাধীন (আলাদা পাস) হয়ে যাবে। চালিয়ে যাবেন?`, { title: 'ব্লক ভাঙবে', icon: '🧩', danger: true, confirmText: 'হ্যাঁ, ভাঙুন' }))) return;
      if (!(await this.checkAdminPin())) return;
      await this.db.bulkPut('subjects', b.members.map(s => this._withBlock(s, null)));
      await this._afterSubjectChange();
      return this.toast(`"${b.name}" ব্লক ভেঙে দেওয়া হয়েছে।`);
    }
    if (!(await this.checkAdminPin())) return;
    await this.db.put('subjects', this._withBlock(sub, null));
    await this._afterSubjectChange();
    this.toast(`"${sub.name}" ব্লক থেকে সরানো হয়েছে।`);
  },

  async dissolveBlock(key) {
    const b = this.getBlockByKey(key);
    if (!b) return;
    if (!(await this.confirmBox(`"${b.name}" ব্লক ভেঙে দিলে এর ${b.members.length}টি বিষয় আলাদা আলাদা বিষয় হিসেবে (প্রতিটি অংশে ৩৩%) পাস-ফেল হবে এবং GPA হিসাবে আলাদা ইউনিট গণ্য হবে। চালিয়ে যাবেন?`, { title: 'ব্লক ভাঙুন', icon: '🗑', danger: true, confirmText: 'হ্যাঁ, ভাঙুন' }))) return;
    if (!(await this.checkAdminPin())) return;
    await this.db.bulkPut('subjects', b.members.map(s => this._withBlock(s, null)));
    await this._afterSubjectChange();
    this.toast(`"${b.name}" ব্লক ভেঙে দেওয়া হয়েছে।`);
  },

  /* ---------- বিষয় যোগ / মোছা / রিসেট ---------- */
  async addCustomSubject(e) {
    e.preventDefault();
    const code = document.getElementById('sub-code').value.trim();
    const name = document.getElementById('sub-name').value.trim();
    const classes = document.getElementById('sub-classes').value.split(',').map(x => x.trim()).filter(Boolean);
    const group = document.getElementById('sub-group').value;
    const cq = parseInt(document.getElementById('sub-cq').value, 10) || 0;
    const mcq = parseInt(document.getElementById('sub-mcq').value, 10) || 0;
    const prac = parseInt(document.getElementById('sub-prac').value, 10) || 0;
    const ruleSel = this._pickVal('sub-partrule', 'separate');
    const partRule = PART_RULES[ruleSel] ? ruleSel : 'separate';

    if (!code || !name) return this.toast('বিষয় কোড ও নাম দিন।', 'error');
    if (cq + mcq + prac <= 0) return this.toast('অন্তত একটি অংশে পূর্ণমান ০-এর বেশি দিতে হবে।', 'error');
    // একই শ্রেণী ও বিভাগে একই কোড দুইবার হলে নম্বর একে অপরের উপর লেখা হয়ে যেত
    const clash = this.subjects.find(x => String(x.code) === code && x.classes.some(c => classes.includes(c)) &&
      (x.group === group || x.group === 'ALL' || group === 'ALL'));
    if (clash) return this.toast(`কোড ${code} এই শ্রেণী/বিভাগে আগে থেকেই আছে ("${clash.name}")। অন্য একটি কোড দিন।`, 'error');

    // পুরোনো স্বয়ংক্রিয় নিয়ম: ১০১/১০২ = বাংলা, ১০৭/১০৮ = ইংরেজি জোড়া। আগে থেকে ওই ব্লক থাকলে তার নাম/নিয়ম মেনে যুক্ত হয়
    const legacyPg = ['101', '102'].includes(code) ? 'BANGLA' : ['107', '108'].includes(code) ? 'ENGLISH' : undefined;
    let blockPart = {};
    if (legacyPg) {
      const sib = this.subjects.find(x => x.pairGroup === legacyPg && this._clsKey(x) === classes.join('-'));
      blockPart = {
        pairGroup: legacyPg,
        blockName: sib ? this.getBlockName(sib) : (legacyPg === 'BANGLA' ? 'বাংলা' : 'ইংরেজি'),
        passRule: sib ? this.getBlockRule(sib) : (legacyPg === 'BANGLA' ? 'partwise' : 'total')
      };
    }

    const newSub = {
      id: `custom_${Date.now()}`,
      code,
      name,
      classes,
      group,
      cq,
      mcq,
      prac,
      partRule,
      cfgV: 2,
      ...blockPart,
      // শুধু "ঐচ্ছিক / ৪র্থ বিষয়" নির্বাচন করলেই ঐচ্ছিক হবে (আগে ৯ম-১০ম-এর সব কাস্টম বিষয় ভুলবশত ঐচ্ছিক হয়ে হারিয়ে যেত)
      isOptionalAllowed: (classes.includes('9') || classes.includes('10')) && (document.getElementById('sub-type')?.value === 'optional')
    };
    await this.db.put('subjects', newSub);
    e.target.reset();
    this.onPartRuleFormChange();
    await this._afterSubjectChange();
    this.toast('নতুন বিষয় সফলভাবে যুক্ত হয়েছে!');
  },

  async deleteSubject(id) {
    const sub = this.subjects.find(s => s.id === id);
    if (!sub) return;
    const inBlock = sub.pairGroup ? this.getBlockOf(sub) : null;
    const msg = 'আপনি কি এই বিষয়টি তালিকা থেকে মুছে ফেলতে চান?' +
      (inBlock ? `\n\n(এটি "${inBlock.name}" ব্লকের অংশ। মুছলে ব্লকে ২টির কম বিষয় থাকলে ব্লক ভেঙে যাবে।)` : '');
    if (!(await this.confirmBox(msg, { title: 'বিষয় মুছুন', danger: true, confirmText: 'মুছে ফেলুন' }))) return;
    await this.db.delete('subjects', id);
    if (this._cfgEditId === id) { this._cfgEditing = false; this._cfgEditId = null; }
    // ব্লকে একটি মাত্র বিষয় বাকি থাকলে তাকে স্বাধীন করা (এক সদস্যের ব্লক অর্থহীন)
    if (inBlock && inBlock.members.length - 1 === 1) {
      const rest = inBlock.members.find(m => m.id !== id);
      await this.db.put('subjects', this._withBlock(rest, null));
    }
    await this._afterSubjectChange();
  },

  async resetDefaultSubjects() {
    if (!(await this.confirmBox('ডিফল্ট NCTB বিষয় তালিকায় রিসেট করতে চান? (আপনার সব এডিট, নতুন বিষয় ও ব্লক মুছে ডিফল্টে ফিরবে)', { title: 'ডিফল্টে রিসেট', icon: '♻️', danger: true, confirmText: 'রিসেট করুন' }))) return;
    await this.db.clear('subjects');
    await this.db.bulkPut('subjects', cloneDefaultSubjects());
    this._cfgEditing = false;
    this._cfgEditId = null;
    this._blkForm = { range: '6-7-8', name: '', rule: 'total', sel: new Set() };
    await this._afterSubjectChange();
    this.toast('ডিফল্ট বাংলা ১ম/২য় ও ইংরেজি ১ম/২য় পত্রযুক্ত NCTB কারিকুলাম রিসেট সম্পন্ন হয়েছে।');
  },

  /* ---------- স্বয়ং-পরীক্ষা: নমুনা ডাটায় পাস-ফেল হিসাব যাচাই (ডাটাবেসে কিছুই লেখে না) ---------- */
  selfTestBlocks() {
    const rows = [];
    const sv = { subjects: this.subjects, students: this.students, marks: this.marks };
    const ok = (name, cond, detail) => rows.push({ name, ok: !!cond, detail: detail || '' });
    const sess = this.session;
    const stu = { recordId: `${sess}_ZZ0001`, uid: 'ZZ0001', session: sess, nameBn: 'টেস্ট', nameEn: 'Test', cls: '6', group: 'General', roll: 1, mainElective: '', optionalSubject: '', photo: '' };
    const M = (code, cq, mcq, prac) => ({ id: `${sess}_Half-Yearly_ZZ0001_${code}`, session: sess, exam: 'Half-Yearly', uid: 'ZZ0001', subCode: code, cq, mcq, prac });
    const run = (subjects, marks) => {
      this.subjects = subjects; this.students = [stu]; this.marks = marks;
      return this.computeClassResults('6', 'General', 'Half-Yearly').results[0];
    };
    // ফিক্সচার = আসল ডিফল্ট ৬ষ্ঠ শ্রেণীর বিষয় (বাংলা, ইংরেজি, গণিত ১০৯, বিজ্ঞান ১২৭, ধর্ম ১১১, বাংলাদেশ ১৫০, ICT ১৫৪); কিছু বিষয় ব্লকে বসানো হয়
    const withBlock = (codes, rule) => cloneDefaultSubjects().map(x =>
      (x.classes.includes('6') && x.group === 'General' && codes.includes(x.code)) ? { ...x, pairGroup: 'BLK_T', blockName: 'টেস্ট', passRule: rule } : x);
    const marks = (pct, over = {}) => cloneDefaultSubjects().filter(x => x.classes.includes('6') && x.group === 'General')
      .map(x => over[x.code] ? M(x.code, ...over[x.code]) : M(x.code, Math.round(x.cq * pct), Math.round(x.mcq * pct), Math.round(x.prac * pct)));
    const BASE = cloneDefaultSubjects();
    try {
      // ১) ব্লক ছাড়া: বিজ্ঞানে (১২৭) লিখিত ১০/৭০ → ফেল; ইউনিট ৭
      let r = run(BASE, marks(0.85, { 127: [10, 0, 0] }));
      ok('ব্লক ছাড়া: একটি বিষয়ে কম নম্বরে ফেল (৭টি ইউনিট)', r && !r.passed && r.failedCount === 1 && r.compulsoryCount === 7, r && `passed=${r.passed}, failed=${r.failedCount}, units=${r.compulsoryCount}`);

      // ২) "সমন্বিত মোট" (গণিত+বিজ্ঞান): একই নম্বরে মোট ৩৩%+ → পাস, ইউনিট ১টি কমে ৬
      r = run(withBlock(['109', '127'], 'total'), marks(0.85, { 127: [10, 0, 0] }));
      ok('সমন্বিত মোট: এক বিষয়ে কম হলেও মোট ৩৩% হলে পাস', r && r.passed && r.compulsoryCount === 6, r && `passed=${r.passed}, units=${r.compulsoryCount}`);

      // ৩) "প্রতিটিতে আলাদা পাস": একই নম্বরে ফেল
      r = run(withBlock(['109', '127'], 'each'), marks(0.85, { 127: [10, 0, 0] }));
      ok('প্রতিটিতে আলাদা পাস: একটিতে ফেল করলে পুরো ব্লক ফেল', r && !r.passed && r.failedCount === 1 && r.compulsoryCount === 6, r && `passed=${r.passed}, failed=${r.failedCount}, units=${r.compulsoryCount}`);

      // ৪) "প্রতিটিতে আলাদা পাস": দুটিতেই পাস করলে পাস
      r = run(withBlock(['109', '127'], 'each'), marks(0.85));
      ok('প্রতিটিতে আলাদা পাস: দুটিতেই পাস করলে পাস', r && r.passed && r.gpa === 5, r && `passed=${r.passed}, gpa=${r.gpa}`);

      // ৫) অংশভিত্তিক বনাম মোট: লিখিত যোগফল ঠিক, MCQ যোগফল (৮/৬০) কম, মোট ঠিক
      const mk5 = marks(0.85, { 109: [70, 5, 0], 127: [70, 3, 0] });
      r = run(withBlock(['109', '127'], 'partwise'), mk5);
      ok('অংশভিত্তিক: MCQ যোগফল কম হলে ফেল', r && !r.passed, r && `passed=${r.passed}`);
      r = run(withBlock(['109', '127'], 'total'), mk5);
      ok('সমন্বিত মোট: একই নম্বরে পাস (শুধু মোট দেখা হয়)', r && r.passed, r && `passed=${r.passed}`);

      // ৬) অ-সন্নিহিত ব্লক (১০৯ ও ১৫০; মাঝে ১১১, ১২৭): মার্কশিটে পাশাপাশি
      r = run(withBlock(['109', '150'], 'total'), marks(0.85));
      const codes = r ? r.subDetails.map(d => d.sub.code) : [];
      const i1 = codes.indexOf('109'), i2 = codes.indexOf('150');
      ok('ব্লকের বিষয়গুলো পাশাপাশি সাজানো (মার্কশিটের rowspan-এর জন্য)', Math.abs(i1 - i2) === 1, codes.join(','));
      ok('ব্লকের প্রথম সদস্যে isPairFirst ও pairSpan=২', r && r.subDetails[Math.min(i1, i2)].isPairFirst === true && r.subDetails[Math.min(i1, i2)].pairSpan === 2 && r.subDetails[Math.max(i1, i2)].isPaired === true, r && JSON.stringify([r.subDetails[Math.min(i1, i2)].isPairFirst, r.subDetails[Math.min(i1, i2)].pairSpan]));

      // ৭) ৩ বিষয়ের ব্লক, "প্রতিটিতে আলাদা পাস": একটিতে ফেল → ফেল; ইউনিট ৫
      r = run(withBlock(['109', '127', '150'], 'each'), marks(0.85, { 150: [5, 0, 0] }));
      ok('৩-বিষয়ের ব্লক: একটিতে ফেল করলে ফেল (ইউনিট ৫)', r && !r.passed && r.compulsoryCount === 5, r && `passed=${r.passed}, units=${r.compulsoryCount}`);

      // ৮) ডিফল্ট বাংলা (অংশভিত্তিক) ও ইংরেজি (সমন্বিত মোট) আগের মতোই
      r = run(BASE, marks(0.85, { 101: [20, 25, 0], 102: [30, 12, 0] }));
      ok('ডিফল্ট বাংলা: ১ম পত্রে লিখিত কম হলেও সমন্বিত পাস', r && r.passed, r && `passed=${r.passed}`);
      r = run(BASE, marks(0.85, { 107: [20, 0, 0], 108: [30, 0, 0] }));
      ok('ডিফল্ট ইংরেজি: মোট ঠিক ৩৩%-এ পাস', r && r.passed, r && `passed=${r.passed}`);
      r = run(BASE, marks(0.85, { 107: [20, 0, 0], 108: [29, 0, 0] }));
      ok('ডিফল্ট ইংরেজি: মোট ৩৩%-এর নিচে ফেল', r && !r.passed, r && `passed=${r.passed}`);
      r = run(BASE, marks(0.85));
      ok('ডিফল্ট ৬ষ্ঠ শ্রেণী: সব ৮৫% → GPA 5.00, ৭টি ইউনিট', r && r.passed && r.gpa === 5 && r.compulsoryCount === 7, r && `gpa=${r.gpa}, units=${r.compulsoryCount}`);

      // ৯) অংশ-পাস-পদ্ধতি (লিখিত / MCQ / ব্যবহারিক — আলাদা বা সমন্বয়ে)
      const withRule = (code, rule, parts) => cloneDefaultSubjects().map(x =>
        (x.classes.includes('6') && x.group === 'General' && x.code === code) ? { ...x, ...(parts || {}), partRule: rule } : x);
      const sd = (res, code) => res && res.subDetails.find(d => d.sub.code === code);
      // গণিত ১০৯ (লিখিত ৭০ + MCQ ৩০): লিখিত ২০, MCQ ৩০ → মোট ৫০/১০০
      r = run(withRule('109', 'separate'), marks(0.85, { 109: [20, 30, 0] }));
      ok('আলাদা আলাদা পাস: লিখিত ২০/৭০ হলে ফেল', r && !r.passed && sd(r, '109') && !sd(r, '109').passed && !sd(r, '109').cqPass && sd(r, '109').mcqPass, r && `passed=${r.passed}`);
      r = run(withRule('109', 'cq_mcq'), marks(0.85, { 109: [20, 30, 0] }));
      ok('লিখিত+MCQ সমন্বয়ে: মোট ৫০/১০০ হলে পাস (লিখিত কম হলেও)', r && r.passed && sd(r, '109') && sd(r, '109').passed && sd(r, '109').cqPass && sd(r, '109').gp >= 1, r && `passed=${r.passed}`);
      r = run(withRule('109', 'cq_mcq'), marks(0.85, { 109: [10, 10, 0] }));
      ok('লিখিত+MCQ সমন্বয়ে: মোট ২০/১০০ হলে ফেল', r && !r.passed && sd(r, '109') && !sd(r, '109').passed && sd(r, '109').gp === 0, r && `passed=${r.passed}`);
      r = run(withRule('109', 'all'), marks(0.85, { 109: [20, 30, 0] }));
      ok('সব অংশ সমন্বয়ে: মোট ৫০/১০০ হলে পাস', r && r.passed, r && `passed=${r.passed}`);
      r = run(withRule('109', 'separate'), marks(0.85, { 109: [30, 0, 0] }));
      ok('আলাদা আলাদা পাস: MCQ ০/৩০ হলে ফেল (ডিফল্ট আচরণ অপরিবর্তিত)', r && !r.passed, r && `passed=${r.passed}`);

      // ১০) তিন অংশের বিষয় (লিখিত ৫০ + MCQ ২৫ + ব্যবহারিক ২৫) — ICT ১৫৪-কে নমুনায় তিন অংশের করা হয়েছে
      const P3 = { cq: 50, mcq: 25, prac: 25 };
      r = run(withRule('154', 'separate', P3), marks(0.85, { 154: [50, 25, 5] }));
      ok('তিন অংশ, আলাদা: ব্যবহারিক ৫/২৫ হলে ফেল', r && !sd(r, '154').passed && !sd(r, '154').pracPass, r && JSON.stringify(sd(r, '154') && sd(r, '154').passed));
      r = run(withRule('154', 'cq_mcq', P3), marks(0.85, { 154: [50, 25, 5] }));
      ok('তিন অংশ, লিখিত+MCQ সমন্বয়ে: ব্যবহারিক আলাদা — ৫/২৫ হলে ফেল', r && !sd(r, '154').passed && sd(r, '154').cqPass && sd(r, '154').mcqPass && !sd(r, '154').pracPass, r && JSON.stringify(sd(r, '154') && sd(r, '154').passed));
      r = run(withRule('154', 'cq_mcq', P3), marks(0.85, { 154: [20, 10, 25] }));
      ok('তিন অংশ, লিখিত+MCQ সমন্বয়ে: লিখিত ২০+MCQ ১০=৩০/৭৫ ≥ ২৫ ও ব্যবহারিক পাস → পাস', r && sd(r, '154').passed, r && JSON.stringify(sd(r, '154') && sd(r, '154').passed));
      r = run(withRule('154', 'cq_prac', P3), marks(0.85, { 154: [20, 5, 25] }));
      ok('তিন অংশ, লিখিত+ব্যবহারিক সমন্বয়ে: MCQ আলাদা — ৫/২৫ হলে ফেল', r && !sd(r, '154').passed && !sd(r, '154').mcqPass && sd(r, '154').cqPass && sd(r, '154').pracPass, r && JSON.stringify(sd(r, '154') && sd(r, '154').passed));
      r = run(withRule('154', 'mcq_prac', P3), marks(0.85, { 154: [30, 5, 25] }));
      ok('তিন অংশ, MCQ+ব্যবহারিক সমন্বয়ে: ৩০/৫০ ও লিখিত ৩০/৫০ → পাস (আলাদা হলে MCQ-তে ফেল হতো)', r && sd(r, '154').passed, r && JSON.stringify(sd(r, '154') && sd(r, '154').passed));
      r = run(withRule('154', 'all', P3), marks(0.85, { 154: [50, 25, 5] }));
      ok('তিন অংশ, সব সমন্বয়ে: ৮০/১০০ → পাস', r && sd(r, '154').passed, r && JSON.stringify(sd(r, '154') && sd(r, '154').passed));
      r = run(withRule('154', 'all', P3), marks(0.85, { 154: [10, 5, 5] }));
      ok('তিন অংশ, সব সমন্বয়ে: ২০/১০০ → ফেল', r && !sd(r, '154').passed, r && JSON.stringify(sd(r, '154') && sd(r, '154').passed));

      // ১১) "প্রতিটিতে আলাদা পাস" ব্লকে বিষয়ের নিজস্ব অংশ-পদ্ধতি চলে; অন্য ব্লক-নিয়মে ব্লকের নিয়মই চূড়ান্ত
      const blkWithRule = (blockRule, ruleOf127) => withBlock(['109', '127'], blockRule).map(x => x.code === '127' && x.classes.includes('6') ? { ...x, partRule: ruleOf127 } : x);
      r = run(blkWithRule('each', 'cq_mcq'), marks(0.85, { 127: [20, 30, 0] }));
      ok('"প্রতিটিতে আলাদা" ব্লক + বিষয়ে লিখিত+MCQ সমন্বয়: পাস', r && r.passed, r && `passed=${r.passed}`);
      r = run(blkWithRule('each', 'separate'), marks(0.85, { 127: [20, 30, 0] }));
      ok('"প্রতিটিতে আলাদা" ব্লক + বিষয়ে আলাদা আলাদা: ফেল', r && !r.passed, r && `passed=${r.passed}`);
      r = run(blkWithRule('total', 'separate'), marks(0.85, { 127: [20, 30, 0] }));
      ok('"সমন্বিত মোট" ব্লকে ব্লকের নিয়মই চূড়ান্ত: মোট ৩৩%+ → পাস', r && r.passed, r && `passed=${r.passed}`);
    } catch (err) {
      ok('স্বয়ং-পরীক্ষা চলাকালীন কোনো ত্রুটি হয়নি', false, err && err.message);
    } finally {
      this.subjects = sv.subjects; this.students = sv.students; this.marks = sv.marks;     // আসল ডাটা ফেরত
    }
    return rows;
  },

  runBlockSelfTest() {
    const rows = this.selfTestBlocks();
    const bad = rows.filter(r => !r.ok).length;
    const out = document.getElementById('blk-selftest-out');
    if (out) {
      out.innerHTML = `
        <div class="border ${bad ? 'border-rose-400 bg-rose-50' : 'border-emerald-400 bg-emerald-50'} rounded-xl p-3 text-xs space-y-1 text-slate-900">
          <div class="font-extrabold">${bad ? `❌ ${bad}টি পরীক্ষা ব্যর্থ` : `✅ সব ${rows.length}টি পরীক্ষা সফল`} (আপনার ডাটা বদলায়নি)</div>
          ${rows.map(r => `<div>${r.ok ? '✅' : '❌'} ${this.esc(r.name)}${r.ok ? '' : ` <span class="text-rose-700">[${this.esc(r.detail)}]</span>`}</div>`).join('')}
        </div>`;
    }
    this.toast(bad ? `স্বয়ং-পরীক্ষা: ${bad}টি ব্যর্থ!` : `স্বয়ং-পরীক্ষা: সব ${rows.length}টি সফল ✅`, bad ? 'error' : 'success');
    return rows;
  },

  exportMarksExcel() {
    const exam = document.getElementById('mk-exam').value;
    const cls = document.getElementById('mk-class').value;
    const grp = document.getElementById('mk-group').value;
    const subId = document.getElementById('mk-subject').value;
    const sub = this.subjects.find(s => s.id === subId);
    if (!sub) return;
    const list = this.getStudentsTakingSubject(cls, grp, sub);

    const rows = list.map(s => {
      const mk = this.marks.find(m => m.id === `${this.session}_${exam}_${s.uid}_${sub.code}`) || {};
      return {
        Roll: s.roll,
        UniqueID: s.uid,
        StudentName: s.nameBn,
        SubjectCode: sub.code,
        CQ_Max: sub.cq,
        CQ: mk.cq ?? '',
        MCQ_Max: sub.mcq,
        MCQ: mk.mcq ?? '',
        Practical_Max: sub.prac,
        Practical: mk.prac ?? ''
      };
    });
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Marks');
    XLSX.writeFile(wb, `Marks_${this.session}_${exam}_Class${cls}_${sub.code}.xlsx`);
  },

  importMarksExcel(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (e) => {
      const wb = XLSX.read(new Uint8Array(e.target.result), { type: 'array' });
      const rows = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]]);
      const exam = document.getElementById('mk-exam').value;
      const subId = document.getElementById('mk-subject').value;
      const sub = this.subjects.find(s => s.id === subId);
      const toSave = [];

      rows.forEach(r => {
        const uid = String(r.UniqueID || '').trim();
        const isBlank = v => v === undefined || v === null || String(v).trim() === '';
        if (uid && sub && !(isBlank(r.CQ) && isBlank(r.MCQ) && isBlank(r.Practical))) {
          const clean = (v, mx) => { const n = Number(v); return Math.min(mx, Math.max(0, Number.isFinite(n) ? n : 0)); };
          toSave.push({
            id: `${this.session}_${exam}_${uid}_${sub.code}`,
            session: this.session,
            exam,
            uid,
            subCode: sub.code,
            cq: clean(r.CQ, sub.cq),
            mcq: clean(r.MCQ, sub.mcq),
            prac: clean(r.Practical, sub.prac)
          });
        }
      });
      await this.db.bulkPut('marks', toSave);
      this.marks = await this.db.getAll('marks');
      this.renderBulkMarkEntryGrid();
      this.updateSubjectPassFailBanner();
      this.syncAllUI();
      this.toast(`${toSave.length}টি নম্বর Excel থেকে সফলভাবে ইমপোর্ট ও সিঙ্ক হয়েছে!`);
      event.target.value = '';
    };
    reader.readAsArrayBuffer(file);
  }

});

/**
 * ============================================================================
 * SMART SCHOOL ERP & RESULT PROCESSING SYSTEM v5.0 PRO (FIXED EDITION)
 * FILE: app.js (PART 3 OF 3)
 * Board Grading (Combined 1st/2nd Papers), Watermark A4 Marksheet, Quick Edit,
 * Selective Roll Promotion, Age Calculator, Certificates & Demo Seeder
 * ============================================================================
 */

Object.assign(App, {

  /* ==================== MODULE 7: BOARD GRADING & WATERMARK A4 MARKSHEET ==================== */
  /* ---------- ছোট হেল্পার ---------- */
  _n(v) {
    const x = Number(v);
    return Number.isFinite(x) && x > 0 ? x : 0;
  },

  /**
   * ৯ম-১০ম শ্রেণীর শিক্ষার্থীর ৪র্থ (ঐচ্ছিক) বিষয়ের কোড।
   * getEffectiveSubjectsForStudent()-এর সাথে হুবহু মিল রাখা হয়েছে:
   * মানবিক/ব্যবসায় শিক্ষায় কোড ফাঁকা থাকলে ডিফল্ট 134 ধরা হয় (আগে এটি আবশ্যিক বিষয় হিসেবে ভুলভাবে গণনা হতো)।
   */
  getStudentOptionalCode(stu) {
    if (!stu || !['9', '10'].includes(String(stu.cls))) return '';
    const opt = String(stu.optionalSubject || '').trim();
    if (opt) return opt;
    return stu.group === 'Science' ? '' : '134';
  },

  /* ---------- একক বিষয়ের মূল্যায়ন (CQ / MCQ / Practical অংশভিত্তিক ৩৩%) ----------
   * standalone = false (ডিফল্ট) হলে বাংলা/ইংরেজির ১ম/২য় পত্র "পত্র-পর্যায়" ফলাফল পায় (ফেল ধরা হয় না);
   * কারণ এই দুই বিষয়ে পাস-ফেল দুই পত্র মিলিয়ে (evaluatePairCombined) নির্ধারিত হয়।
   */
  /* (এই ফাংশনটি প্রোডাক্ট কি দিয়ে এনক্রিপ্টেড — secure-login.js চালুর সময় বসে) */

  /**
   * শতকরা → GP/Grade। passed=false হলে সবসময় F।
   * passed=true হলে ন্যূনতম D (১.০০) — পাস/ফেলের সিদ্ধান্ত কলারের (অংশভিত্তিক বা সমন্বিত নিয়মে)।
   */
  /* (এই ফাংশনটি প্রোডাক্ট কি দিয়ে এনক্রিপ্টেড — secure-login.js চালুর সময় বসে) */

  /* (এই ফাংশনটি প্রোডাক্ট কি দিয়ে এনক্রিপ্টেড — secure-login.js চালুর সময় বসে) */

  getPerformanceRemarkBn(gpa, passed) {
    if (!passed) return 'অকৃতকার্য — বিশেষ যত্ন ও অধিক মনোযোগ প্রয়োজন';
    if (gpa >= 5.00) return 'অসাধারণ ও কৃতিত্বপূর্ণ ফলাফল (Outstanding)';
    if (gpa >= 4.00) return 'অত্যন্ত সন্তোষজনক ফলাফল (Very Good)';
    if (gpa >= 3.50) return 'ভালো ফলাফল, আরও উন্নতি সম্ভব (Good)';
    if (gpa >= 3.00) return 'সন্তোষজনক ফলাফল (Satisfactory)';
    return 'উত্তীর্ণ — পড়াশোনায় আরও অধিক প্রচেষ্টা প্রয়োজন';
  },

  /**
   * ১ম ও ২য় পত্রের সমন্বিত পাস/গ্রেড:
   *  • BANGLA  : CQ-যোগফল ≥ ৩৩% (মোট CQ-এর) এবং MCQ-যোগফল ≥ ৩৩% (মোট MCQ-এর) [ব্যবহারিক থাকলে তাও];
   *              CQ/MCQ আলাদা না থাকলে মোট নম্বর ≥ ৩৩%।
   *  • ENGLISH : দুই পত্রের মোট ≥ ৩৩% (এক পত্রে কম হলেও অন্য পত্র দিয়ে পূরণ হলে পাস)।
   *  • GP/Grade : (মোট প্রাপ্ত / মোট পূর্ণমান)×১০০ থেকে একটি মাত্র গ্রেড ও GP।
   * items = [{ sub, cq, mcq, prac }, ...]
   */
  evaluatePairCombined(items) {
    // নির্ণায়ক: সবচেয়ে ছোট কোডের সদস্যের নিয়ম (সব সদস্যে একই বসানো থাকে; ভিন্ন হলেও ফল স্থির থাকে)
    const lead = items.reduce((a, b) => this._codeCmp(b.sub, a.sub) < 0 ? b : a).sub;
    const rule = this.getBlockRule(lead);
    let tCq = 0, tMcq = 0, tPrac = 0, mCq = 0, mMcq = 0, mPrac = 0;
    items.forEach(it => {
      const s = it.sub;
      mCq += this._n(s.cq); mMcq += this._n(s.mcq); mPrac += this._n(s.prac);
      tCq += Math.min(this._n(s.cq), this._n(it.cq));
      tMcq += Math.min(this._n(s.mcq), this._n(it.mcq));
      tPrac += Math.min(this._n(s.prac), this._n(it.prac));
    });
    const full = mCq + mMcq + mPrac;
    const total = tCq + tMcq + tPrac;

    let cqPass = true, mcqPass = true, pracPass = true, passed, failReason = '';
    const partwise = rule === 'partwise' && (mMcq > 0 || mPrac > 0);

    if (full === 0) {
      passed = false; failReason = 'পূর্ণমান নেই';
    } else if (rule === 'each') {
      // প্রতিটি বিষয়ে আলাদা পাস আবশ্যক: প্রতিটি বিষয় তার নিজস্ব "পাস পদ্ধতি" (লিখিত/MCQ/ব্যবহারিক আলাদা বা সমন্বয়ে) অনুযায়ী যাচাই হয়
      const failed = [];
      items.forEach(it => {
        const ev = this.evaluatePartRule(it.sub, it.cq, it.mcq, it.prac);
        if (!ev.cqPass) cqPass = false;
        if (!ev.mcqPass) mcqPass = false;
        if (!ev.pracPass) pracPass = false;
        if (!ev.passed) failed.push(it.sub.code);
      });
      passed = failed.length === 0;
      failReason = failed.length ? `কোড ${failed.join(', ')} ফেল` : '';
    } else if (partwise) {
      cqPass = mCq === 0 || tCq >= this.getPassMarkLimit(mCq);
      mcqPass = mMcq === 0 || tMcq >= this.getPassMarkLimit(mMcq);
      pracPass = mPrac === 0 || tPrac >= this.getPassMarkLimit(mPrac);
      passed = cqPass && mcqPass && pracPass;
      const f = [];
      if (!cqPass) f.push('সমন্বিত লিখিত');
      if (!mcqPass) f.push('সমন্বিত MCQ');
      if (!pracPass) f.push('সমন্বিত ব্যবহারিক');
      failReason = f.join('+');
    } else {
      passed = total >= this.getPassMarkLimit(full);
      cqPass = passed;
      failReason = passed ? '' : 'সমন্বিত <33%';
    }

    const pct = full > 0 ? (total * 100) / full : 0;
    const g = this.pctToGPAndGrade(pct, passed);
    return { passed, total, full, pct, gp: g.gp, lg: g.lg, failReason,
             cq: tCq, mcq: tMcq, prac: tPrac, cqPass, mcqPass, pracPass };
  },

  /** মার্ক-এন্ট্রি স্ক্রিনে একটি পত্রের সাথে অপর পত্র মিলিয়ে সমন্বিত অবস্থা (পেয়ার না হলে null) */
  getPairStatusForEntry(stu, exam, sub, curVals) {
    if (!stu || !sub || !sub.pairGroup) return null;
    const sibs = this.getEffectiveSubjectsForStudent(stu).filter(x => x.pairGroup === sub.pairGroup);
    if (sibs.length < 2) return null;
    const cur = curVals || {};
    const has = v => v !== undefined && v !== null && String(v) !== '';
    let complete = true;
    const items = sibs.map(x => {
      if (x.id === sub.id) {
        if (!(has(cur.cq) || has(cur.mcq) || has(cur.prac))) complete = false;
        return { sub: x, cq: cur.cq, mcq: cur.mcq, prac: cur.prac };
      }
      const mk = this.marks.find(m => m.id === `${this.session}_${exam}_${stu.uid}_${x.code}`);
      if (!mk) { complete = false; return { sub: x, cq: 0, mcq: 0, prac: 0 }; }
      return { sub: x, cq: mk.cq, mcq: mk.mcq, prac: mk.prac };
    });
    const pc = this.evaluatePairCombined(items);
    pc.complete = complete;
    pc.label = this.getBlockName(sub);
    return pc;
  },

  /** ব্লকের পাস-নিয়মের বর্ণনা (ব্যানারে দেখানোর জন্য) */
  pairRuleTextBn(sub) {
    const blk = this.getBlockOf(sub);
    const members = blk ? blk.members : [sub];
    return this.blockRuleTextBn(members, blk ? blk.rule : this.getBlockRule(sub), blk ? blk.name : this.getBlockName(sub));
  },

  /** গ্রেড/স্ট্যাটাস ব্যাজ (পেয়ার পত্র হলে সমন্বিত ফলাফল দেখায়) */
  evalBadgeHTML(res, sub, pair) {
    const base = 'px-2.5 py-0.5 rounded-full font-bold';
    if (sub && sub.pairGroup && pair) {
      if (!pair.complete) {
        return `<span class="bg-sky-500/15 text-sky-700 dark:text-sky-300 ${base}">${pair.label} সমন্বিত: অপর পত্রের নম্বরের অপেক্ষায়</span>`;
      }
      return pair.passed
        ? `<span class="bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 ${base}">সমন্বিত ${pair.total}/${pair.full}: ${pair.lg} (${pair.gp.toFixed(2)}) • পাস</span>`
        : `<span class="bg-rose-500/15 text-rose-600 dark:text-rose-300 ${base}">সমন্বিত ${pair.total}/${pair.full}: F (0.00) • ফেল (${pair.failReason})</span>`;
    }
    if (res.isPaper) {
      return `<span class="bg-sky-500/15 text-sky-700 dark:text-sky-300 ${base}">পত্র-নম্বর (সমন্বিত পাস প্রযোজ্য)</span>`;
    }
    return res.passed
      ? `<span class="bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 ${base}">${res.lg} (${res.gp.toFixed(2)}) • পাস</span>`
      : `<span class="bg-rose-500/15 text-rose-600 dark:text-rose-300 ${base}">F (0.00) • ফেল (${res.failReason})</span>`;
  },

  /**
   * বোর্ড গ্রেডিং ইঞ্জিন (সংশোধিত):
   *  • বাংলা ১ম+২য় ও ইংরেজি ১ম+২য় = ১টি করে সমন্বিত বিষয় (GP/Grade/Divisor সব ১টি)।
   *  • অন্যান্য বিষয়: CQ/MCQ/Practical প্রতিটি অংশে আলাদা ৩৩%।
   *  • ৪র্থ বিষয়: Bonus = max(0, GP − 2); ফেল করলে ফলাফলে কোনো প্রভাব নেই; Divisor-এ যুক্ত হয় না।
   *  • মেধাক্রম: পাস → চূড়ান্ত GPA → GPA(৪র্থ ছাড়া) → মোট নম্বর → রোল।
   */
  computeClassResults(cls, grp, mode) {
    const students = this.getFilteredStudents(cls, grp);
    const allGroupSubs = this.getSubjectsForClassGroup(cls, grp);

    const highestBySub = {};
    allGroupSubs.forEach(sub => { highestBySub[sub.code] = 0; });
    let highestClassTotal = 0;

    const rawStudentEval = students.map(stu => {
      const optCode = this.getStudentOptionalCode(stu);
      const stuSubs = this.getEffectiveSubjectsForStudent(stu);

      const subDetails = stuSubs.map(sub => {
        const isOptional = !!(sub.isOptionalAllowed && optCode && sub.code === optCode);
        if (mode === 'Combined') {
          const hy = this.marks.find(m => m.id === `${this.session}_Half-Yearly_${stu.uid}_${sub.code}`) || { cq: 0, mcq: 0, prac: 0 };
          const an = this.marks.find(m => m.id === `${this.session}_Annual_${stu.uid}_${sub.code}`) || { cq: 0, mcq: 0, prac: 0 };
          const avgCq = Math.round((this._n(hy.cq) + this._n(an.cq)) / 2);
          const avgMcq = Math.round((this._n(hy.mcq) + this._n(an.mcq)) / 2);
          const avgPrac = Math.round((this._n(hy.prac) + this._n(an.prac)) / 2);
          const ev = this.evaluateSubjectMark(sub, avgCq, avgMcq, avgPrac);
          const hyTotal = this._n(hy.cq) + this._n(hy.mcq) + this._n(hy.prac);
          const anTotal = this._n(an.cq) + this._n(an.mcq) + this._n(an.prac);
          if (ev.total > (highestBySub[sub.code] || 0)) highestBySub[sub.code] = ev.total;
          return { sub, isOptional, hyTotal, anTotal, ...ev };
        } else {
          const mk = this.marks.find(m => m.id === `${this.session}_${mode}_${stu.uid}_${sub.code}`) || { cq: 0, mcq: 0, prac: 0 };
          const ev = this.evaluateSubjectMark(sub, mk.cq, mk.mcq, mk.prac);
          if (ev.total > (highestBySub[sub.code] || 0)) highestBySub[sub.code] = ev.total;
          return { sub, isOptional, hyTotal: ev.total, anTotal: ev.total, ...ev };
        }
      });

      subDetails.sort((a, b) => {
        if (a.isOptional !== b.isOptional) return a.isOptional ? 1 : -1;
        return Number(a.sub.code) - Number(b.sub.code);
      });

      // ব্লকের বিষয়গুলো পাশাপাশি রাখা — নইলে মার্কশিটের rowspan (সমন্বিত গ্রেড ঘর) ভুল সারিতে ছড়িয়ে যায়
      {
        const seenBlk = new Set(), ordered = [];
        subDetails.forEach(d => {
          const pg = (!d.isOptional && d.sub.pairGroup) ? d.sub.pairGroup : null;
          if (!pg) { ordered.push(d); return; }
          if (seenBlk.has(pg)) return;
          seenBlk.add(pg);
          subDetails.filter(x => !x.isOptional && x.sub.pairGroup === pg).forEach(x => ordered.push(x));
        });
        subDetails.length = 0;
        ordered.forEach(x => subDetails.push(x));
      }

      const compulsoryRaw = subDetails.filter(d => !d.isOptional);
      const optionalSub = subDetails.find(d => d.isOptional);

      const processedPairs = new Set();
      const compulsoryUnits = [];

      compulsoryRaw.forEach(d => {
        const pg = d.sub.pairGroup;
        if (pg) {
          if (processedPairs.has(pg)) return;
          const pairItems = compulsoryRaw.filter(x => x.sub.pairGroup === pg);
          if (pairItems.length >= 2) {
            processedPairs.add(pg);
            const pc = this.evaluatePairCombined(pairItems.map(x => ({ sub: x.sub, cq: x.cq, mcq: x.mcq, prac: x.prac })));
            pairItems.forEach((item, idx) => {
              item.isPaired = true;
              item.isPairFirst = idx === 0;
              item.pairSpan = pairItems.length;
              item.pairTotal = pc.total;
              item.pairFull = pc.full;
              item.pairPct = pc.pct;
              item.pairGP = pc.gp;
              item.pairLG = pc.lg;
              item.pairPassed = pc.passed;
              item.pairFailReason = pc.failReason;
              // প্রদর্শনের জন্য পত্র-স্তরের ফ্ল্যাগও সমন্বিত ফলাফলের সাথে মিলিয়ে দেওয়া হলো
              item.passed = pc.passed; item.gp = pc.gp; item.lg = pc.lg;
              item.cqPass = pc.cqPass; item.mcqPass = pc.mcqPass; item.pracPass = pc.pracPass;
            });
            compulsoryUnits.push({ code: pg, gp: pc.gp, lg: pc.lg, passed: pc.passed });
            return;
          }
          // একটি মাত্র পত্র থাকলে সাধারণ একক বিষয়ের মতো কঠোর মূল্যায়ন
          Object.assign(d, this.evaluateSubjectMark(d.sub, d.cq, d.mcq, d.prac, true));
        }
        compulsoryUnits.push({ code: d.sub.code, gp: d.gp, lg: d.lg, passed: d.passed });
      });

      const failedCompulsory = compulsoryUnits.filter(u => !u.passed).length;
      const totalMarks = subDetails.reduce((acc, d) => acc + d.total, 0);
      const totalFullMarks = subDetails.reduce((acc, d) => acc + d.fullMarks, 0);
      const percentage = totalFullMarks > 0 ? ((totalMarks * 100) / totalFullMarks).toFixed(1) : '0.0';

      if (totalMarks > highestClassTotal) highestClassTotal = totalMarks;

      const unitCount = compulsoryUnits.length;
      const passed = failedCompulsory === 0 && unitCount > 0;
      const compulsoryGP = compulsoryUnits.reduce((acc, u) => acc + u.gp, 0);

      // ৪র্থ বিষয়: পাস করে GP > 2 হলে (GP − 2) বোনাস; ফেল হলে ০ — কোনোভাবেই ফেল ঘটায় না
      const optionalBonus = (optionalSub && optionalSub.passed && optionalSub.gp > 2.00) ? (optionalSub.gp - 2.00) : 0;

      const gpaWithout4th = passed ? compulsoryGP / unitCount : 0;
      const finalGPA = passed ? Math.min(5.00, (compulsoryGP + optionalBonus) / unitCount) : 0;
      const finalLG = passed ? this.gpToLetterGrade(Number(finalGPA.toFixed(2))) : 'F';

      return {
        stu,
        subDetails,
        compulsoryUnits,
        compulsoryCount: unitCount,
        failedCount: failedCompulsory,
        totalMarks,
        totalFullMarks,
        percentage,
        gpaWithout4th: Number(gpaWithout4th.toFixed(2)),
        optionalBonus: Number(optionalBonus.toFixed(2)),
        optionalGP: optionalSub ? optionalSub.gp : 0,
        optionalPassed: optionalSub ? !!optionalSub.passed : false,
        gpa: Number(finalGPA.toFixed(2)),
        lg: finalLG,
        passed
      };
    });

    const rollNum = x => { const n = Number(x.stu.roll); return Number.isFinite(n) ? n : Number.MAX_SAFE_INTEGER; };
    const sortedForMerit = [...rawStudentEval].sort((a, b) => {
      if (a.passed !== b.passed) return a.passed ? -1 : 1;
      if (a.passed) {
        if (b.gpa !== a.gpa) return b.gpa - a.gpa;                           // ২. চূড়ান্ত GPA (৪র্থ সহ)
        if (b.gpaWithout4th !== a.gpaWithout4th) return b.gpaWithout4th - a.gpaWithout4th; // ৩. GPA (৪র্থ ছাড়া)
        if (b.totalMarks !== a.totalMarks) return b.totalMarks - a.totalMarks;   // ৪. মোট নম্বর
        return rollNum(a) - rollNum(b);                                         // ৫. রোল
      }
      // ফেল করা শিক্ষার্থী: কম বিষয়ে ফেল আগে → বেশি মোট নম্বর → ছোট রোল
      if (a.failedCount !== b.failedCount) return a.failedCount - b.failedCount;
      if (b.totalMarks !== a.totalMarks) return b.totalMarks - a.totalMarks;
      return rollNum(a) - rollNum(b);
    });

    let meritCounter = 0;
    sortedForMerit.forEach((item, idx) => {
      item.meritPos = item.passed ? ++meritCounter : null;
      item.overallRank = idx + 1;
      item.highestClassTotal = highestClassTotal;
    });

    return { results: sortedForMerit, highestBySub, allSubs: allGroupSubs, highestClassTotal };
  },

  showResultSubView(viewName) {
    this.currentResultSubView = viewName;
    this.processAndRenderResults();
  },

  processAndRenderResults() {
    const mode = document.getElementById('res-mode')?.value || 'Half-Yearly';
    const cls = document.getElementById('res-class')?.value || '6';
    const grp = document.getElementById('res-group')?.value || 'General';
    const { results, highestBySub, allSubs } = this.computeClassResults(cls, grp, mode);

    const total = results.length;
    const passed = results.filter(r => r.passed).length;
    const failed = total - passed;
    const gpa5 = results.filter(r => r.gpa === 5.00).length;
    const passRate = total ? ((passed / total) * 100).toFixed(1) : '0.0';

    const kpiStrip = document.getElementById('result-kpi-strip');
    if (kpiStrip) {
      kpiStrip.innerHTML = `
        <div class="modern-card p-3.5 border-l-4 border-l-blue-600"><div class="text-xs text-slate-500">মোট পরীক্ষার্থী</div><div class="text-2xl font-extrabold text-blue-700">${total}</div></div>
        <div class="modern-card p-3.5 border-l-4 border-l-emerald-500"><div class="text-xs text-slate-500">উত্তীর্ণ (Passed)</div><div class="text-2xl font-extrabold text-emerald-600">${passed}</div></div>
        <div class="modern-card p-3.5 border-l-4 border-l-rose-500"><div class="text-xs text-slate-500">অকৃতকার্য (Failed)</div><div class="text-2xl font-extrabold text-rose-600">${failed}</div></div>
        <div class="modern-card p-3.5 border-l-4 border-l-amber-500"><div class="text-xs text-slate-500">জিপিএ ৫.০০ (A+)</div><div class="text-2xl font-extrabold text-amber-500">${gpa5}</div></div>
        <div class="modern-card p-3.5 border-l-4 border-l-indigo-500"><div class="text-xs text-slate-500">পাশের হার</div><div class="text-2xl font-extrabold text-indigo-600">${passRate}%</div></div>
        <div class="modern-card p-3.5 flex items-center justify-center">
          <button onclick="App.printCurrentResultView()" class="bg-blue-700 hover:bg-blue-600 text-white text-xs font-bold px-3 py-2.5 rounded-xl w-full shadow">🖨 বর্তমান ভিউ প্রিন্ট (A4)</button>
        </div>
      `;
    }

    const container = document.getElementById('result-display-container');
    if (!container) return;

    if (!results.length) {
      container.innerHTML = `<p class="text-center py-8 text-slate-400 text-sm">এই শ্রেণী ও বিভাগে কোনো শিক্ষার্থী বা ফলাফল পাওয়া যায়নি।</p>`;
      return;
    }

    if (this.currentResultSubView === 'tabulation') {
      container.innerHTML = this.buildTabulationHTML(cls, grp, mode, results, highestBySub, allSubs);
    } else {
      container.innerHTML = this.buildMeritListHTML(cls, grp, mode, results);
    }
  },

  buildMeritListHTML(cls, grp, mode, results) {
    const isNineTen = ['9','10'].includes(cls);
    const header = this.buildPrintSchoolHeader(
      `মেধাক্রম তালিকা (Merit List) — ${EXAM_LABELS_BN[mode]} ${this.session}<br/>${CLASS_LABELS_BN[cls]} | বিভাগ: ${GROUP_LABELS_BN[grp]}`
    );

    const rows = results.map(r => {
      const att = this.getStudentYearlyAttendance(r.stu.uid, r.stu.cls, r.stu.group);
      return `
        <tr class="${r.passed ? 'hover:bg-blue-500/5' : 'bg-rose-500/10'}">
          <td class="text-center font-extrabold text-sm ${r.passed ? 'text-emerald-600' : 'text-rose-600'}">
            ${r.passed ? `🏆 মেধাক্রম #${r.meritPos}` : `অকৃতকার্য (${r.failedCount} বিষয়ে)`}
          </td>
          <td class="text-center font-bold">${r.stu.roll}</td>
          <td class="font-mono font-bold text-blue-700 dark:text-blue-400">${r.stu.uid}</td>
          <td class="font-bold">${this.esc(r.stu.nameBn)}</td>
          <td class="text-center font-extrabold">${r.totalMarks} / ${r.totalFullMarks} (${r.percentage}%)</td>
          ${isNineTen ? `<td class="text-center">${r.gpaWithout4th.toFixed(2)}</td>` : ''}
          <td class="text-center font-extrabold text-sm">${r.gpa.toFixed(2)}</td>
          <td class="text-center font-bold ${r.lg === 'F' ? 'text-rose-500' : 'text-emerald-600'}">${r.lg}</td>
          <td class="text-center font-semibold">${att.present}/${att.working} (${att.rate}%)</td>
          <td class="text-center space-x-1 no-print whitespace-nowrap">
            <button onclick="App.openQuickMarkModal('${r.stu.uid}')" class="bg-amber-500 hover:bg-amber-400 text-white px-2.5 py-1 rounded-md font-bold text-xs shadow">✏️ নম্বর এডিট</button>
            <button onclick="App.previewMarksheet('${r.stu.uid}')" class="bg-teal-700 hover:bg-teal-600 text-white px-2.5 py-1 rounded-md font-bold text-xs shadow">👁 প্রিভিউ</button>
            <button onclick="App.printSingleMarksheet('${r.stu.uid}')" class="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white px-3 py-1 rounded-md font-bold text-xs shadow">📄 মার্কশিট প্রিন্ট</button>
          </td>
        </tr>
      `;
    }).join('');

    return `
      <div id="printable-result-view">
        ${header}
        <table class="w-full text-xs border-collapse formal-table mt-3">
          <thead>
            <tr>
              <th>মেধাক্রম (Merit)</th>
              <th>রোল</th>
              <th>ইউনিক আইডি</th>
              <th>শিক্ষার্থীর নাম</th>
              <th>মোট নম্বর ও হার</th>
              ${isNineTen ? `<th>GPA (৪র্থ ছাড়া)</th>` : ''}
              <th>চূড়ান্ত GPA</th>
              <th>লেটার গ্রেড</th>
              <th>হাজিরা</th>
              <th class="no-print text-center">কুইক এডিট ও প্রিন্ট</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  },

  buildTabulationHTML(cls, grp, mode, results, highestBySub, allSubs) {
    const header = this.buildPrintSchoolHeader(
      `এক নজরে ফলাফল / ট্যাবুলেশন শিট (Tabulation Sheet) — ${EXAM_LABELS_BN[mode]} ${this.session}<br/>${CLASS_LABELS_BN[cls]} | বিভাগ: ${GROUP_LABELS_BN[grp]}`
    );

    const subHeaders = allSubs.map(s => `
      <th class="text-center text-[10px]">
        <div>${s.code}</div>
        <div>${s.name}</div>
        <div class="text-amber-300">সর্বোচ্চ: ${highestBySub[s.code] || 0}</div>
      </th>
    `).join('');

    const rows = [...results].sort((a, b) => a.stu.roll - b.stu.roll).map(r => {
      const att = this.getStudentYearlyAttendance(r.stu.uid, r.stu.cls, r.stu.group);
      const cells = allSubs.map(s => {
        const d = r.subDetails.find(x => x.sub.code === s.code);
        if (!d) return `<td class="text-center text-slate-400 select-none">-</td>`;
        return `
          <td class="text-center text-[10px] ${d.lg === 'F' ? 'bg-rose-500/10 text-rose-600 font-bold' : ''}">
            <div class="font-bold">${d.total}</div>
            <div>${d.lg} (${d.gp.toFixed(1)})</div>
            ${d.isPaired ? '<div class="text-[8px] text-indigo-600">সমন্বিত</div>' : ''}
          </td>
        `;
      }).join('');

      return `
        <tr>
          <td class="text-center font-bold">${r.stu.roll}</td>
          <td class="font-semibold whitespace-nowrap">
            ${this.esc(r.stu.nameBn)}<div class="font-mono text-[9px] text-slate-500">${r.stu.uid}</div>
            <button onclick="App.openQuickMarkModal('${r.stu.uid}')" class="no-print text-blue-600 dark:text-blue-400 font-extrabold text-[10px] underline ml-1">✏️ এডিট</button>
          </td>
          ${cells}
          <td class="text-center font-extrabold">${r.totalMarks} (${r.percentage}%)</td>
          <td class="text-center font-extrabold">${r.gpa.toFixed(2)}</td>
          <td class="text-center font-bold ${r.lg === 'F' ? 'text-rose-500' : 'text-emerald-600'}">${r.lg}</td>
          <td class="text-center font-semibold">${att.present}/${att.working}</td>
          <td class="text-center font-bold">${r.passed ? `#${r.meritPos}` : 'F'}</td>
        </tr>
      `;
    }).join('');

    return `
      <div id="printable-result-view">
        ${header}
        <table class="w-full text-[11px] border-collapse formal-table mt-2">
          <thead>
            <tr>
              <th>রোল</th>
              <th>শিক্ষার্থীর নাম ও আইডি</th>
              ${subHeaders}
              <th>মোট নম্বর ও হার</th>
              <th>GPA</th>
              <th>গ্রেড</th>
              <th>হাজিরা</th>
              <th>মেধাক্রম</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  },

  /* ==================== QUICK MARK EDIT MODAL ENGINE ==================== */
  openQuickMarkModal(uid, overrideExam = null) {
    const stu = this.students.find(s => s.session === this.session && s.uid === uid);
    if (!stu) return;
    this.quickEditUID = uid;

    const currentResMode = document.getElementById('res-mode')?.value || 'Half-Yearly';
    const exam = overrideExam || (currentResMode === 'Combined' ? 'Annual' : currentResMode);

    document.getElementById('qmm-title').textContent = `নম্বরের দ্রুত পরিবর্তন (Quick Edit) — ${stu.nameBn} (রোল: ${stu.roll})`;
    document.getElementById('qmm-subtitle').textContent = `ইউনিক আইডি: ${stu.uid} | শ্রেণী: ${CLASS_LABELS_BN[stu.cls]} (${GROUP_LABELS_BN[stu.group]})`;

    const subs = this.getEffectiveSubjectsForStudent(stu);

    const body = document.getElementById('qmm-body');
    body.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2 mb-3 bg-blue-50 dark:bg-slate-800 p-2.5 rounded-xl border border-blue-200 dark:border-slate-700 text-xs">
        <div class="font-bold text-blue-900 dark:text-blue-300">যে পরীক্ষার নম্বর এডিট করতে চান তা নির্বাচন করুন:</div>
        <select id="qmm-exam-select" onchange="App.openQuickMarkModal('${uid}', this.value)" class="modern-input font-extrabold text-xs">
          <option value="Half-Yearly" ${exam === 'Half-Yearly' ? 'selected' : ''}>অর্ধবার্ষিক পরীক্ষা (Half-Yearly)</option>
          <option value="Annual" ${exam === 'Annual' ? 'selected' : ''}>বার্ষিক পরীক্ষা (Annual)</option>
          <option value="Test" ${exam === 'Test' ? 'selected' : ''}>নির্বাচনী / টেস্ট পরীক্ষা (Test)</option>
        </select>
      </div>
      <table class="w-full text-xs border-collapse formal-table" id="quick-modal-table" data-uid="${uid}" data-exam="${exam}">
        <thead>
          <tr>
            <th>কোড</th>
            <th>বিষয়ের নাম</th>
            <th>পূর্ণমান</th>
            <th>লিখিত (CQ)</th>
            <th>MCQ</th>
            <th>ব্যবহারিক</th>
            <th>প্রাপ্ত মোট</th>
            <th>গ্রেড ও স্ট্যাটাস</th>
          </tr>
        </thead>
        <tbody>
          ${subs.map(sub => {
            const mkId = `${this.session}_${exam}_${uid}_${sub.code}`;
            const saved = this.marks.find(m => m.id === mkId) || { cq: '', mcq: '', prac: '' };
            const ev = this.evaluateSubjectMark(sub, saved.cq, saved.mcq, saved.prac);
            const cqPass = this.getPartLimit(sub, 'cq');
            const mcqPass = this.getPartLimit(sub, 'mcq');
            const pracPass = this.getPartLimit(sub, 'prac');
            const isOpt = sub.isOptionalAllowed && this.getStudentOptionalCode(stu) === sub.code;

            return `
              <tr data-subcode="${sub.code}" data-subid="${sub.id}">
                <td class="font-mono font-bold text-center">${sub.code}</td>
                <td class="font-semibold">
                  ${sub.name}
                  ${isOpt ? '<span class="bg-amber-500/20 text-amber-700 px-1.5 py-0.5 rounded text-[10px] font-bold ml-1">৪র্থ বিষয়</span>' : ''}
                </td>
                <td class="text-center text-slate-500">${sub.cq + sub.mcq + sub.prac}</td>
                <td class="text-center">
                  <input type="number" min="0" max="${sub.cq}" data-max="${sub.cq}" data-pass="${cqPass}" data-label="লিখিত" value="${saved.cq}"
                    ${sub.cq === 0 ? 'disabled' : ''} oninput="App.onQuickModalInput(this)" onkeydown="App.handleEnterKeyNav(event, '#quick-modal-table')" class="qmm-cq w-20 modern-input text-center font-extrabold" />
                </td>
                <td class="text-center">
                  <input type="number" min="0" max="${sub.mcq}" data-max="${sub.mcq}" data-pass="${mcqPass}" data-label="MCQ" value="${saved.mcq}"
                    ${sub.mcq === 0 ? 'disabled' : ''} oninput="App.onQuickModalInput(this)" onkeydown="App.handleEnterKeyNav(event, '#quick-modal-table')" class="qmm-mcq w-20 modern-input text-center font-extrabold" />
                </td>
                <td class="text-center">
                  <input type="number" min="0" max="${sub.prac}" data-max="${sub.prac}" data-pass="${pracPass}" data-label="ব্যবহারিক" value="${saved.prac}"
                    ${sub.prac === 0 ? 'disabled' : ''} oninput="App.onQuickModalInput(this)" onkeydown="App.handleEnterKeyNav(event, '#quick-modal-table')" class="qmm-prac w-20 modern-input text-center font-extrabold" />
                </td>
                <td class="qmm-total text-center font-extrabold text-blue-900 dark:text-blue-300">${saved.cq !== '' || saved.mcq !== '' || saved.prac !== '' ? ev.total : '-'}</td>
                <td class="qmm-lg text-center font-extrabold">
                  ${saved.cq !== '' || saved.mcq !== '' || saved.prac !== ''
                    ? this.evalBadgeHTML(ev, sub, this.getPairStatusForEntry(stu, exam, sub, saved))
                    : '-'}
                </td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    `;

    document.getElementById('quick-mark-modal').classList.remove('hidden');
  },

  closeQuickMarkModal() {
    document.getElementById('quick-mark-modal').classList.add('hidden');
    this.quickEditUID = null;
  },

  onQuickModalInput(inputEl) {
    const maxAllowed = Number(inputEl.dataset.max || 0);
    const passLimit = Number(inputEl.dataset.pass || 0);
    if (inputEl.value !== '') {
      let num = Number(inputEl.value);
      if (!Number.isFinite(num) || num < 0) { inputEl.value = 0; num = 0; }
      if (num > maxAllowed) {
        inputEl.value = maxAllowed;
        num = maxAllowed;
        inputEl.classList.add('input-error-shake');
        setTimeout(() => inputEl.classList.remove('input-error-shake'), 600);
      }
      if (num < passLimit) inputEl.classList.add('border-rose-500', 'text-rose-600');
      else inputEl.classList.remove('border-rose-500', 'text-rose-600');
    }

    const tr = inputEl.closest('tr');
    const sub = this.subjects.find(s => s.id === tr.dataset.subid);
    if (!sub) return;
    const cq = tr.querySelector('.qmm-cq').value;
    const mcq = tr.querySelector('.qmm-mcq').value;
    const prac = tr.querySelector('.qmm-prac').value;
    const res = this.evaluateSubjectMark(sub, cq, mcq, prac);

    const anyVal = cq !== '' || mcq !== '' || prac !== '';
    this._paintGroupedParts(tr, 'qmm', sub, res, anyVal);
    tr.querySelector('.qmm-total').textContent = anyVal ? res.total : '-';
    if (!anyVal) {
      tr.querySelector('.qmm-lg').innerHTML = '-';
    } else {
      const qTable = document.getElementById('quick-modal-table');
      const stuQ = this.students.find(x => x.session === this.session && x.uid === qTable?.dataset.uid);
      const pair = this.getPairStatusForEntry(stuQ, qTable?.dataset.exam, sub, { cq, mcq, prac });
      tr.querySelector('.qmm-lg').innerHTML = this.evalBadgeHTML(res, sub, pair);
    }
  },

  async saveQuickModalMarks() {
    if (!this.quickEditUID) return;
    if (!(await this.checkAdminPin())) return;
    const table = document.getElementById('quick-modal-table');
    const uid = table.dataset.uid;
    const exam = table.dataset.exam;

    const items = [];
    table.querySelectorAll('tbody tr').forEach(tr => {
      const subCode = tr.dataset.subcode;
      const sub = this.subjects.find(s => s.id === tr.dataset.subid);
      const cq = tr.querySelector('.qmm-cq').value;
      const mcq = tr.querySelector('.qmm-mcq').value;
      const prac = tr.querySelector('.qmm-prac').value;

      if (sub && (cq !== '' || mcq !== '' || prac !== '')) {
        items.push({
          id: `${this.session}_${exam}_${uid}_${subCode}`,
          session: this.session,
          exam,
          uid,
          subCode,
          cq: Math.min(sub.cq, Math.max(0, Number(cq || 0))),
          mcq: Math.min(sub.mcq, Math.max(0, Number(mcq || 0))),
          prac: Math.min(sub.prac, Math.max(0, Number(prac || 0)))
        });
      }
    });

    await this.db.bulkPut('marks', items);
    this.marks = await this.db.getAll('marks');
    this.closeQuickMarkModal();
    this.syncAllUI();
    this.toast('নম্বর সফলভাবে পরিবর্তিত হয়েছে এবং ফলাফল ও মেধাক্রম স্বয়ংক্রিয়ভাবে আপডেট হয়েছে!');
  },

  buildMarksheetCardHTML(r, cls, grp, mode, highestBySub, totalStudentsInClass = 1) {
    const s = r.stu;
    const isNineTen = ['9','10'].includes(s.cls);
    const att = this.getStudentYearlyAttendance(s.uid, s.cls, s.group);
    const isCombined = mode === 'Combined';
    const remarkBn = this.getPerformanceRemarkBn(r.gpa, r.passed);

    const qrVerifyUrl = this.generateQRDataURL(
      `RESULT|EIIN:${this.settings.eiin}|ID:${s.uid}|Name:${s.nameEn}|Class:${s.cls}|Roll:${s.roll}|Exam:${mode}-${this.session}|GPA:${r.gpa.toFixed(2)}|Grade:${r.lg}|Total:${r.totalMarks}`,
      360
    );
    const barcodeSvg = this.generateBarcodeSVGString(s.uid, 18, 1.15);

    const subRows = r.subDetails.map((d, idx) => {
      const showPairCells = !d.isPaired || d.isPairFirst;
      const rowspanAttr = d.isPaired && d.isPairFirst ? `rowspan="${d.pairSpan}"` : '';
      const dispLG = d.isPaired ? d.pairLG : d.lg;
      const dispGP = d.isPaired ? d.pairGP : d.gp;

      return `
        <tr style="background: ${idx % 2 === 0 ? 'rgba(255,255,255,0.35)' : 'rgba(224,242,245,0.5)'};">
          <td class="text-center font-mono font-bold text-blue-900">${d.sub.code}</td>
          <td class="font-bold text-slate-900">
            ${d.sub.name}
            ${d.isOptional ? '<span style="background:#fef3c7;color:#92400e;border:1px solid #f59e0b;padding:1px 5px;border-radius:4px;font-size:9px;margin-left:4px;">৪র্থ বিষয় (ঐচ্ছিক)</span>' : ''}
          </td>
          <td class="text-center font-semibold">${d.fullMarks}</td>
          <td class="text-center font-bold text-indigo-700">${highestBySub[d.sub.code] || 0}</td>
          ${isCombined ? `<td class="text-center">${d.hyTotal}</td><td class="text-center">${d.anTotal}</td>` : ''}
          <td class="text-center ${!d.cqPass ? 'text-rose-600 font-extrabold' : ''}">${d.sub.cq > 0 ? d.cq : '-'}</td>
          <td class="text-center ${!d.mcqPass ? 'text-rose-600 font-extrabold' : ''}">${d.sub.mcq > 0 ? d.mcq : '-'}</td>
          <td class="text-center ${!d.pracPass ? 'text-rose-600 font-extrabold' : ''}">${d.sub.prac > 0 ? d.prac : '-'}</td>
          <td class="text-center font-extrabold text-blue-950">
            ${d.total}
            ${d.isPaired && d.isPairFirst ? `<div class="text-[8.5px] text-indigo-700 font-bold">(সমন্বিত: ${d.pairTotal}/${d.pairFull}${d.pairPassed ? '' : ' • ফেল: ' + d.pairFailReason})</div>` : ''}
          </td>
          ${showPairCells ? `
            <td ${rowspanAttr} class="text-center font-extrabold align-middle ${dispLG === 'F' ? 'text-rose-600' : 'text-emerald-700'}">${dispLG}</td>
            <td ${rowspanAttr} class="text-center font-extrabold align-middle">${dispGP.toFixed(2)}</td>
          ` : ''}
        </tr>
      `;
    }).join('');

    return `
      <div class="page-break avoid-break marksheet-a4 ms-a4-full text-[11px] leading-snug" ${isNineTen && (mode === 'Half-Yearly' || mode === 'Annual') ? 'data-ms-fit="1"' : ''} style="--row-pad:${r.subDetails.length <= 8 ? 9 : r.subDetails.length <= 10 ? 7 : r.subDetails.length <= 12 ? 5 : 4}px">
        ${this.settings.logo ? `<img src="${this.settings.logo}" class="marksheet-watermark" alt="Watermark" />` : ''}

        <div class="marksheet-content space-y-2">
          <div class="flex items-center justify-between border-b-2 border-blue-800 pb-2 gap-3">
            <div class="flex flex-col items-center">
              ${this.settings.logo ? `<img src="${this.settings.logo}" class="ms-logo" />` : `<div class="w-16"></div>`}
              <span class="ms-eiin">EIIN: ${this.esc(this.settings.eiin)}</span>
            </div>

            <div class="text-center flex-1 px-2">
              <h1 class="ms-school-name">${this.esc(this.settings.nameBn)}</h1>
              <p class="ms-school-en">${this.esc(this.settings.nameEn)}</p>
              <p class="ms-school-addr">${this.esc(this.settings.address)} • স্থাপিত: ${this.esc(this.settings.estd)}</p>

              <div class="ms-title">
                <div class="font-extrabold text-[15px] text-amber-200 tracking-wide">একাডেমিক ট্রান্সক্রিপ্ট ও প্রগতিপত্র</div>
                <div class="text-[11px] font-bold uppercase tracking-widest text-blue-100">ACADEMIC TRANSCRIPT — ${EXAM_LABELS_BN[mode]} (${this.session})</div>
              </div>
            </div>

            <table class="text-[9.5px] border-collapse ms-table leading-tight">
              <thead>
                <tr><th>নম্বর পরিসর (%)</th><th>গ্রেড</th><th>পয়েন্ট</th></tr>
              </thead>
              <tbody>
                <tr><td>80 - 100</td><td class="text-center font-bold text-emerald-700">A+</td><td class="text-center font-bold">5.00</td></tr>
                <tr><td>70 - 79</td><td class="text-center font-bold">A</td><td class="text-center">4.00</td></tr>
                <tr><td>60 - 69</td><td class="text-center font-bold">A-</td><td class="text-center">3.50</td></tr>
                <tr><td>50 - 59</td><td class="text-center font-bold">B</td><td class="text-center">3.00</td></tr>
                <tr><td>40 - 49</td><td class="text-center font-bold">C</td><td class="text-center">2.00</td></tr>
                <tr><td>33 - 39</td><td class="text-center font-bold">D</td><td class="text-center">1.00</td></tr>
                <tr><td>00 - 32</td><td class="text-center font-bold text-rose-600">F</td><td class="text-center text-rose-600">0.00</td></tr>
              </tbody>
            </table>
          </div>

          <div style="background: rgba(255,255,255,0.55);"
               class="flex justify-between items-center gap-3 p-2 border border-blue-300 rounded-xl">
            <div class="grid grid-cols-3 gap-x-4 gap-y-1.5 flex-1 text-[12.5px]">
              <div><strong>শিক্ষার্থীর নাম:</strong> <span class="font-extrabold text-blue-950">${this.esc(s.nameBn)}</span></div>
              <div><strong>Name (English):</strong> <span class="font-bold text-slate-800">${this.esc(s.nameEn)}</span></div>
              <div><strong>ইউনিক আইডি:</strong> <span class="font-mono font-extrabold text-blue-700">${s.uid}</span></div>
              <div><strong>পিতার নাম:</strong> ${this.esc(s.father)}</div>
              <div><strong>মাতার নাম:</strong> ${this.esc(s.mother)}</div>
              <div><strong>শ্রেণী ও বিভাগ:</strong> <span class="font-bold text-indigo-900">${CLASS_LABELS_BN[s.cls]} (${GROUP_LABELS_BN[s.group]})</span></div>
              <div><strong>শ্রেণী রোল:</strong> <span class="font-extrabold bg-amber-200 text-slate-950 px-2 py-0.2 rounded">${s.roll}</span></div>
              <div><strong>জন্ম তারিখ ও রক্ত:</strong> ${s.dob || '-'} ${s.blood ? `(${this.esc(s.blood)})` : ''}</div>
              <div><strong>মেধাক্রম (Merit):</strong> <span class="font-extrabold ${r.passed ? 'text-emerald-700' : 'text-rose-600'}">${r.passed ? `মেধাক্রম #${r.meritPos} (মোট ${totalStudentsInClass} জনে)` : 'অকৃতকার্য (Failed)'}</span></div>
            </div>
            <img src="${s.photo || ''}" class="w-[76px] h-[92px] object-cover border-2 border-blue-800 rounded-lg shadow-sm bg-white" />
          </div>

          <table class="w-full text-[11.5px] border-collapse ms-table ms-main">
            <thead>
              <tr>
                <th class="w-12">কোড</th>
                <th class="text-left">বিষয়ের নাম</th>
                <th>পূর্ণমান</th>
                <th>সর্বোচ্চ</th>
                ${isCombined ? `<th>অর্ধবার্ষিক</th><th>বার্ষিক</th>` : ''}
                <th>লিখিত</th>
                <th>MCQ</th>
                <th>ব্যবহারিক</th>
                <th>প্রাপ্ত মোট</th>
                <th>লেটার গ্রেড</th>
                <th>গ্রেড পয়েন্ট (GP)</th>
              </tr>
            </thead>
            <tbody>${subRows}</tbody>
            <tfoot>
              <tr style="background: rgba(214,241,244,0.7); font-weight: 800;">
                <td colspan="${isCombined ? 9 : 7}" class="text-right text-blue-950">সর্বমোট প্রাপ্ত নম্বর (${r.totalFullMarks}-এর মধ্যে), শতকরা হার ও চূড়ান্ত ফলাফল:</td>
                <td class="text-center text-xs text-blue-950">${r.totalMarks} (${r.percentage}%)</td>
                <td class="text-center text-xs ${r.lg === 'F' ? 'text-rose-600' : 'text-emerald-700'}">${r.lg}</td>
                <td class="text-center text-xs text-blue-950">GPA: ${r.gpa.toFixed(2)}</td>
              </tr>
            </tfoot>
          </table>

          <div class="grid grid-cols-2 gap-2 text-[10px]">
            <div class="border border-emerald-300 rounded-xl p-2 bg-emerald-50/50">
              <div class="font-extrabold text-emerald-950 border-b border-emerald-200 pb-1 mb-1 flex items-center justify-between">
                <span>📅 হাজিরা ও উপস্থিতি প্রতিবেদন</span>
                <span class="bg-emerald-600 text-white px-2 py-0.2 rounded-full text-[9.5px]">উপস্থিতি: ${att.rate}%</span>
              </div>
              <div class="grid grid-cols-4 gap-1 text-center">
                <div class="bg-white border rounded p-1"><div class="text-slate-500 text-[9px]">কার্যদিবস</div><div class="font-extrabold text-xs">${att.working} দিন</div></div>
                <div class="bg-white border rounded p-1"><div class="text-emerald-700 text-[9px]">উপস্থিত (P)</div><div class="font-extrabold text-xs text-emerald-700">${att.present} দিন</div></div>
                <div class="bg-white border rounded p-1"><div class="text-rose-600 text-[9px]">অনুপস্থিত (A)</div><div class="font-extrabold text-xs text-rose-600">${att.absent} দিন</div></div>
                <div class="bg-white border rounded p-1"><div class="text-amber-700 text-[9px]">ছুটি (L)</div><div class="font-extrabold text-xs text-amber-700">${att.leave} দিন</div></div>
              </div>
            </div>

            <div class="border border-blue-300 rounded-xl p-2 bg-blue-50/50">
              <div class="font-extrabold text-blue-950 border-b border-blue-200 pb-1 mb-1 flex items-center justify-between">
                <span>🏆 ফলাফল বিশ্লেষণ</span>
                <span class="${r.passed ? 'bg-emerald-600' : 'bg-rose-600'} text-white px-2 py-0.2 rounded-full text-[9.5px]">${r.passed ? 'PASSED' : 'FAILED'}</span>
              </div>
              <div class="grid grid-cols-4 gap-1 text-center">
                <div class="bg-white border rounded p-1"><div class="text-slate-500 text-[9px]">সর্বোচ্চ</div><div class="font-extrabold text-xs text-indigo-700">${r.highestClassTotal}</div></div>
                <div class="bg-white border rounded p-1"><div class="text-slate-500 text-[9px]">${isNineTen ? '৪র্থ বোনাস' : 'শতকরা হার'}</div><div class="font-extrabold text-xs text-amber-700">${isNineTen ? `+${r.optionalBonus.toFixed(2)}` : `${r.percentage}%`}</div></div>
                <div class="bg-white border rounded p-1"><div class="text-blue-800 text-[9px]">GPA</div><div class="font-extrabold text-xs text-blue-800">${r.gpa.toFixed(2)}</div></div>
                <div class="bg-white border rounded p-1"><div class="text-emerald-800 text-[9px]">মেধাক্রম</div><div class="font-extrabold text-xs text-emerald-800">${r.passed ? `#${r.meritPos}` : 'N/A'}</div></div>
              </div>
            </div>
          </div>

          <div class="flex items-center justify-between bg-amber-50/70 border border-amber-300 rounded-lg px-3 py-1 text-[10px]">
            <div><strong>শিক্ষকের মন্তব্য:</strong> <span class="font-extrabold text-blue-950 ml-1">${remarkBn}</span></div>
            <div>${barcodeSvg}</div>
          </div>

          <div class="flex justify-between items-end pt-2 px-1 text-[10px]"style=" MARGIN-TOP: 0;">
            <div class="flex items-center gap-2">
              <img src="${qrVerifyUrl}" alt="QR" class="ms-qr" />
              <div class="text-[11px] text-slate-700 leading-snug">
                <div class="font-extrabold text-blue-950 text-[12px]">ডিজিটাল ভেরিফিকেশন QR</div><div>স্ক্যান করে ফলাফল যাচাই করুন</div>
                <div>প্রিন্ট: ${new Date().toLocaleDateString('bn-BD')}</div>
              </div>
            </div>

            <div class="text-center"><div class="h-10"></div><div class="border-t border-blue-900 px-3 pt-0.5 font-bold">অভিভাবক</div></div>
            <div class="text-center"><div class="h-10"></div><div class="border-t border-blue-900 px-3 pt-0.5 font-bold">শ্রেণী শিক্ষক</div></div>
            <div class="text-center">
              ${this.settings.ecSig ? `<img src="${this.settings.ecSig}" class="h-10 mx-auto object-contain" />` : `<div class="h-10"></div>`}
              <div class="border-t border-blue-900 px-3 pt-0.5 font-bold">পরীক্ষা নিয়ন্ত্রক</div>
            </div>
            <div class="text-center">
              ${this.settings.hmSig ? `<img src="${this.settings.hmSig}" class="h-10 mx-auto object-contain" />` : `<div class="h-10"></div>`}
              <div class="border-t border-blue-900 px-3 pt-0.5 font-bold">প্রধান শিক্ষক</div>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  _resultCtxFor(uid) {
    const stu = this.students.find(s => s.session === this.session && s.uid === uid);
    return {
      mode: document.getElementById('res-mode').value,
      cls: stu ? stu.cls : document.getElementById('res-class').value,
      grp: stu ? stu.group : document.getElementById('res-group').value
    };
  },

  previewMarksheet(uid) {
    const { mode, cls, grp } = this._resultCtxFor(uid);
    const { results, highestBySub } = this.computeClassResults(cls, grp, mode);
    const r = results.find(x => x.stu.uid === uid);
    if (!r) return;
    this._previewUid = uid;
    document.getElementById('ms-preview-body').innerHTML = this.buildMarksheetCardHTML(r, cls, grp, mode, highestBySub, results.length);
    const md = document.getElementById('marksheet-preview-modal');
    md.classList.remove('hidden'); md.classList.add('flex');
    const body = document.getElementById('ms-preview-body');
    this.fitMarksheetPages(body);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => this.fitMarksheetPages(body)).catch(() => {});
  },

  /**
   * ৯ম–১০ম শ্রেণীর (অর্ধবার্ষিক/বার্ষিক) মার্কশিট: বিষয় বেশি হলে কনটেন্ট A4 পেজের চেয়ে লম্বা হয়ে নিচের অংশ
   * (QR, স্বাক্ষর) কেটে যেত। এখানে মেপে দেখা হয়; লম্বা হলে প্রথমে সারির ফাঁক কমানো হয়, তারপরও না হলে
   * কনটেন্ট সামান্য ছোট (zoom) করে পুরো পেজে বসানো হয়। যেখানে আগে থেকেই ঠিক ছিল সেখানে কিছুই বদলায় না।
   */
  fitMarksheetPages(root) {
    try {
      (root || document).querySelectorAll('.ms-a4-full[data-ms-fit]').forEach(sh => {
        const content = sh.querySelector('.marksheet-content');
        if (!content) return;
        content.style.zoom = '';
        const over = () => sh.scrollHeight > sh.clientHeight + 1;
        if (!over()) return;
        let pad = parseFloat(String(sh.style.getPropertyValue('--row-pad')).trim()) || 4;
        while (over() && pad > 1) { pad -= 1; sh.style.setProperty('--row-pad', pad + 'px'); }
        let z = 1, guard = 0;
        while (over() && guard++ < 14 && z > 0.55) {
          const ratio = (sh.clientHeight - 3) / sh.scrollHeight;
          z = Math.max(0.55, z * Math.min(ratio, 0.99));
          content.style.zoom = z.toFixed(3);
        }
      });
    } catch (e) { console.warn('marksheet fit', e); }
  },

  /* ---------- যেকোনো শ্রেণীর শিক্ষার্থী নাম/আইডি/রোল দিয়ে খুঁজে নম্বর এডিট ---------- */
  searchStudentForMarks() {
    const box = document.getElementById('res-search-results');
    if (!box) return;
    const q = (document.getElementById('res-search')?.value || '').trim().toLowerCase();
    if (!q) {
      box.innerHTML = `<div class="text-xs text-slate-400 py-2">নাম, আইডি বা রোল লিখুন — যেকোনো শ্রেণীর (৬ষ্ঠ–১০ম) শিক্ষার্থী পাওয়া যাবে।</div>`;
      return;
    }
    const all = this.students
      .filter(s => s.session === this.session)
      .filter(s => [s.nameBn, s.nameEn, s.uid].some(x => String(x || '').toLowerCase().includes(q)) || String(s.roll) === q)
      .sort((a, b) => Number(a.cls) - Number(b.cls) || a.roll - b.roll);
    const list = all.slice(0, 12);
    if (!list.length) {
      box.innerHTML = `<div class="text-xs text-rose-500 font-bold py-2">কোনো শিক্ষার্থী পাওয়া যায়নি।</div>`;
      return;
    }
    box.innerHTML = `
      <div class="text-[11px] text-slate-500 mb-1.5">${this.bnNum(all.length)} জন পাওয়া গেছে${all.length > list.length ? ` (প্রথম ${this.bnNum(list.length)} জন দেখানো হচ্ছে — আরও নির্দিষ্ট করে লিখুন)` : ''}</div>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-2">
        ${list.map(s => `
          <div class="flex items-center gap-3 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/40">
            <img src="${s.photo || ''}" class="w-10 h-12 rounded-lg object-cover border" alt="" />
            <div class="flex-1 min-w-0">
              <div class="font-extrabold text-sm truncate">${this.esc(s.nameBn)}</div>
              <div class="text-[11px] text-slate-500 truncate">ID: <span class="font-mono font-bold text-blue-700 dark:text-blue-300">${this.esc(s.uid)}</span> • ${CLASS_LABELS_BN[s.cls]} (${GROUP_LABELS_BN[s.group] || this.esc(s.group)}) • রোল ${this.esc(s.roll)}</div>
            </div>
            <div class="flex flex-col gap-1">
              <button onclick="App.openMarkEditorFromSearch('${s.uid}')" class="bg-amber-500 hover:bg-amber-400 text-white px-2.5 py-1 rounded-md font-bold text-[11px] whitespace-nowrap">✏️ নম্বর এডিট</button>
              <button onclick="App.previewMarksheet('${s.uid}')" class="bg-teal-700 hover:bg-teal-600 text-white px-2.5 py-1 rounded-md font-bold text-[11px] whitespace-nowrap">👁 মার্কশিট</button>
            </div>
          </div>`).join('')}
      </div>`;
  },

  openMarkEditorFromSearch(uid) {
    const exam = document.getElementById('res-search-exam')?.value || 'Half-Yearly';
    this.openQuickMarkModal(uid, exam);
  },

  onResultSearchKey(e) {
    if (e.key !== 'Enter') return;
    const q = (document.getElementById('res-search')?.value || '').trim().toLowerCase();
    if (!q) return;
    const hits = this.students.filter(s => s.session === this.session &&
      ([s.nameBn, s.nameEn, s.uid].some(x => String(x || '').toLowerCase().includes(q)) || String(s.roll) === q));
    const exact = hits.filter(s => s.uid.toLowerCase() === q);
    const pick = exact.length === 1 ? exact[0] : (hits.length === 1 ? hits[0] : null);
    if (pick) this.openMarkEditorFromSearch(pick.uid);
    else this.toast(hits.length ? 'একাধিক ফলাফল আছে — তালিকা থেকে বেছে নিন।' : 'কোনো শিক্ষার্থী পাওয়া যায়নি।', 'warn');
  },

  closeMarksheetPreview() {
    const md = document.getElementById('marksheet-preview-modal');
    md.classList.add('hidden'); md.classList.remove('flex');
  },

  printSingleMarksheet(uid) {
    const { mode, cls, grp } = this._resultCtxFor(uid);
    const { results, highestBySub } = this.computeClassResults(cls, grp, mode);
    const r = results.find(x => x.stu.uid === uid);
    if (!r) return;
    const html = this.buildMarksheetCardHTML(r, cls, grp, mode, highestBySub, results.length);
    this.printHTML(html, false);
  },

  printAllMarksheets() {
    const mode = document.getElementById('res-mode').value;
    const cls = document.getElementById('res-class').value;
    const grp = document.getElementById('res-group').value;
    const { results, highestBySub } = this.computeClassResults(cls, grp, mode);
    if (!results.length) {
      this.toast('কোনো শিক্ষার্থীর ফলাফল পাওয়া যায়নি!', 'error');
      return;
    }
    const allHtml = results.map(r => this.buildMarksheetCardHTML(r, cls, grp, mode, highestBySub, results.length)).join('');
    this.printHTML(allHtml, false);
  },

  printCurrentResultView() {
    const el = document.getElementById('printable-result-view');
    if (!el) return;
    const isLandscape = this.currentResultSubView === 'tabulation';
    this.printHTML(el.innerHTML, isLandscape);
  },

  /* ==================== MODULE 8: CHECKBOX-BASED SELECTIVE NEXT-CLASS PROMOTION (FIXED & ADDED) ==================== */
  previewPromotion(filterMode = 'PASSED') {
    this._promoEdited = false;
    const fromCls = document.getElementById('promo-from-class')?.value || '6';
    const fromGrp = document.getElementById('promo-from-group')?.value || 'General';
    const toCls = String(Number(fromCls) + 1);

    const targetGroupWrap = document.getElementById('promo-target-group-wrap');
    if (targetGroupWrap) {
      if (fromCls === '8') targetGroupWrap.classList.remove('hidden');
      else targetGroupWrap.classList.add('hidden');
    }

    const fromSessionEl = document.getElementById('promo-from-session');
    if (fromSessionEl) fromSessionEl.value = this.session;

    let { results } = this.computeClassResults(fromCls, fromGrp, 'Annual');
    const hasAnyAnnualMarks = results.some(r => r.totalMarks > 0);
    if (!hasAnyAnnualMarks) {
      results = this.computeClassResults(fromCls, fromGrp, 'Half-Yearly').results;
    }

    const box = document.getElementById('promotion-preview-box');
    if (!box) return;

    if (!results.length) {
      box.innerHTML = `<p class="text-center py-8 text-slate-400 text-sm">এই শ্রেণী ও বিভাগে উত্তোলনের জন্য কোনো শিক্ষার্থী পাওয়া যায়নি।</p>`;
      const cntEl = document.getElementById('promo-selected-count');
      if (cntEl) cntEl.textContent = '0';
      return;
    }

    this.selectedPromotionUIDs.clear();
    results.forEach(r => {
      if (filterMode === 'ALL') this.selectedPromotionUIDs.add(r.stu.uid);
      else if (filterMode === 'PASSED' && r.passed) this.selectedPromotionUIDs.add(r.stu.uid);
    });

    let autoRollCounter = 1;
    const rows = results.map(r => {
      const isChecked = this.selectedPromotionUIDs.has(r.stu.uid);
      const assignedRoll = isChecked ? autoRollCounter++ : r.stu.roll;

      return `
        <tr data-uid="${r.stu.uid}" data-passed="${r.passed ? '1' : '0'}" class="${isChecked ? 'bg-emerald-500/5' : 'opacity-65'} hover:bg-blue-500/5 transition">
          <td class="text-center">
            <input type="checkbox" class="promo-row-check w-4 h-4 accent-emerald-600 cursor-pointer"
                   value="${r.stu.uid}" ${isChecked ? 'checked' : ''}
                   onchange="App.onPromoCheckChange()" />
          </td>
          <td class="text-center font-bold">${r.stu.roll}</td>
          <td class="font-mono font-bold text-blue-700 dark:text-blue-400">${r.stu.uid}</td>
          <td class="font-bold">${this.esc(r.stu.nameBn)}</td>
          <td class="text-center font-extrabold">${r.totalMarks} (${r.percentage}%)</td>
          <td class="text-center font-extrabold ${r.passed ? 'text-emerald-600' : 'text-rose-600'}">
            ${r.passed ? `${r.gpa.toFixed(2)} (${r.lg}) • মেধাক্রম #${r.meritPos}` : `F (${r.failedCount} বিষয়ে ফেল)`}
          </td>
          <td class="text-center font-bold text-indigo-700 dark:text-indigo-300">${CLASS_LABELS_BN[toCls]}</td>
          <td class="text-center">
            <input type="number" min="1" value="${assignedRoll}" class="promo-new-roll w-20 modern-input text-center font-extrabold text-emerald-700 dark:text-emerald-300" />
          </td>
        </tr>
      `;
    }).join('');

    box.innerHTML = `
      <table class="w-full text-xs border-collapse formal-table" id="promo-table">
        <thead>
          <tr>
            <th class="w-12 text-center">টিক (✔)</th>
            <th>পূর্ববর্তী রোল</th>
            <th>ইউনিক আইডি</th>
            <th>শিক্ষার্থীর নাম</th>
            <th>বার্ষিক মোট নম্বর</th>
            <th>বার্ষিক GPA ও মেধাক্রম</th>
            <th>নতুন শ্রেণী</th>
            <th>নতুন রোল (এডিটেবল)</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    `;

    this.updatePromoSelectedCount();
  },

  togglePromotionCheckboxes(mode) {
    this.previewPromotion(mode);
  },

  onPromoCheckChange() {
    this._promoEdited = true;
    this.selectedPromotionUIDs.clear();
    let rollSeq = 1;
    document.querySelectorAll('#promo-table tbody tr').forEach(tr => {
      const cb = tr.querySelector('.promo-row-check');
      const rollInput = tr.querySelector('.promo-new-roll');
      if (cb && cb.checked) {
        this.selectedPromotionUIDs.add(cb.value);
        tr.classList.add('bg-emerald-500/5');
        tr.classList.remove('opacity-65');
        if (rollInput) rollInput.value = rollSeq++;
      } else {
        tr.classList.remove('bg-emerald-500/5');
        tr.classList.add('opacity-65');
      }
    });
    this.updatePromoSelectedCount();
  },

  updatePromoSelectedCount() {
    const cntEl = document.getElementById('promo-selected-count');
    if (cntEl) cntEl.textContent = String(this.selectedPromotionUIDs.size);
  },

  async executePromotion() {
    if (!(await this.checkAdminPin())) return;
    const fromCls = document.getElementById('promo-from-class').value;
    const fromGrp = document.getElementById('promo-from-group').value;
    const toCls = String(Number(fromCls) + 1);
    const toSession = document.getElementById('promo-to-session').value;
    const targetGrpForClass9 = document.getElementById('promo-to-group')?.value || 'Science';
    if (toSession === this.session) {
      this.toast('উত্তোলনের লক্ষ্য শিক্ষাবর্ষ বর্তমান শিক্ষাবর্ষ থেকে আলাদা হতে হবে!', 'error');
      return;
    }

    const rows = Array.from(document.querySelectorAll('#promo-table tbody tr'));
    const selectedRows = rows.filter(tr => tr.querySelector('.promo-row-check')?.checked);

    if (!selectedRows.length) {
      this.toast('উত্তোলনের জন্য অন্তত ১ জন শিক্ষার্থীকে টিক (✔) দিন!', 'error');
      return;
    }

    if (!(await this.confirmBox(`আপনি কি নিশ্চিতভাবে ${selectedRows.length} জন শিক্ষার্থীকে ${toSession} শিক্ষাবর্ষের ${CLASS_LABELS_BN[toCls]}-তে উত্তোলন করতে চান?`, { title: 'শ্রেণী উত্তোলন', icon: '🎓', confirmText: 'উত্তোলন করুন' }))) {
      return;
    }

    const toSave = [];
    selectedRows.forEach((tr, idx) => {
      const uid = tr.dataset.uid;
      const newRoll = parseInt(tr.querySelector('.promo-new-roll')?.value, 10) || (idx + 1);
      const origStu = this.students.find(s => s.session === this.session && s.uid === uid);
      if (!origStu) return;

      const nextGroup = fromCls === '8' ? targetGrpForClass9 : fromGrp;
      const isNineTen = ['9', '10'].includes(toCls);
      const nextMainElective = isNineTen && nextGroup === 'Science' ? (origStu.mainElective || '138') : '';
      const nextOptional = isNineTen
        ? (origStu.optionalSubject || (nextGroup === 'Science' ? '126' : '134'))
        : '';

      toSave.push({
        ...origStu,
        recordId: `${toSession}_${origStu.uid}`,
        session: toSession,
        cls: toCls,
        group: nextGroup,
        roll: newRoll,
        mainElective: nextMainElective,
        optionalSubject: nextOptional
      });
    });

    if (!this.settings.sessions.includes(toSession)) {
      this.settings.sessions.push(toSession);
      this.settings.sessions.sort();
      await this.db.put('settings', this.settings);
    }

    await this.db.bulkPut('students', toSave);
    this._promoEdited = false;
    this.students = await this.db.getAll('students');
    this.renderSessionSelectors();
    this.syncAllUI();
    this.toast(`অভিনন্দন! ${toSave.length} জন শিক্ষার্থী ${toSession} শিক্ষাবর্ষে ${CLASS_LABELS_BN[toCls]}-তে সফলভাবে উত্তোলিত হয়েছে!`);
  },

  /* ==================== MODULE 9: AGE CALCULATOR & FILTER ENGINE ==================== */
  calculateExactAge(dobString, refDateString) {
    if (!dobString) return { valid: false };
    const dob = new Date(dobString);
    const ref = refDateString ? new Date(refDateString) : new Date();
    if (isNaN(dob.getTime()) || isNaN(ref.getTime())) return { valid: false };

    let years = ref.getFullYear() - dob.getFullYear();
    let months = ref.getMonth() - dob.getMonth();
    let days = ref.getDate() - dob.getDate();

    if (days < 0) {
      months--;
      const prevMonthLastDay = new Date(ref.getFullYear(), ref.getMonth(), 0).getDate();
      days += prevMonthLastDay;
    }
    if (months < 0) {
      years--;
      months += 12;
    }
    const diffTime = Math.abs(ref - dob);
    const totalDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    return { valid: true, years, months, days, totalDays };
  },

  renderAgeCalculatorTable() {
    const cls = document.getElementById('age-class')?.value || 'ALL';
    const grp = document.getElementById('age-group')?.value || 'ALL';
    const refDate = document.getElementById('age-ref-date')?.value || new Date().toISOString().slice(0, 10);
    const minYr = parseInt(document.getElementById('age-min-yr')?.value, 10);
    const maxYr = parseInt(document.getElementById('age-max-yr')?.value, 10);
    const search = (document.getElementById('age-search')?.value || '').trim();

    const list = this.getFilteredStudents(cls, grp, search).filter(s => {
      if (!s.dob) return isNaN(minYr) && isNaN(maxYr);
      const age = this.calculateExactAge(s.dob, refDate);
      if (!age.valid) return false;
      if (!isNaN(minYr) && age.years < minYr) return false;
      if (!isNaN(maxYr) && age.years > maxYr) return false;
      return true;
    });

    const kpiStrip = document.getElementById('age-kpi-strip');
    if (kpiStrip) {
      kpiStrip.innerHTML = `
        <div class="modern-card p-3 border-l-4 border-l-blue-600"><div class="text-slate-500">ফিল্টারকৃত শিক্ষার্থী</div><div class="text-2xl font-extrabold text-blue-700">${list.length} জন</div></div>
        <div class="modern-card p-3 border-l-4 border-l-emerald-500"><div class="text-slate-500">হিসাবের ভিত্তি তারিখ</div><div class="text-base font-extrabold text-emerald-700">${refDate}</div></div>
        <div class="modern-card p-3 border-l-4 border-l-violet-500"><div class="text-slate-500">সর্বনিম্ন বয়স</div><div class="text-lg font-extrabold text-violet-700">${!isNaN(minYr) ? minYr + ' বছর' : 'নির্ধারিত নয়'}</div></div>
        <div class="modern-card p-3 border-l-4 border-l-amber-500"><div class="text-slate-500">সর্বোচ্চ বয়স</div><div class="text-lg font-extrabold text-amber-700">${!isNaN(maxYr) ? maxYr + ' বছর' : 'নির্ধারিত নয়'}</div></div>
      `;
    }

    const container = document.getElementById('age-table-container');
    if (!container) return;

    if (!list.length) {
      container.innerHTML = `<p class="text-center py-8 text-slate-400 text-sm">এই বয়স সীমার মধ্যে কোনো শিক্ষার্থী পাওয়া যায়নি।</p>`;
      return;
    }

    const rows = list.map(s => {
      const age = this.calculateExactAge(s.dob, refDate);
      return `
        <tr>
          <td class="text-center font-bold">${s.roll}</td>
          <td class="font-mono font-bold text-blue-700 dark:text-blue-400">${s.uid}</td>
          <td class="font-bold">${this.esc(s.nameBn)}</td>
          <td class="text-center">${CLASS_LABELS_BN[s.cls]} (${GROUP_LABELS_BN[s.group]})</td>
          <td class="text-center">
            <input type="date" value="${s.dob || ''}" onchange="App.updateStudentDOBInline('${s.recordId}', this.value)" class="modern-input text-xs font-mono py-1 px-2" />
          </td>
          <td class="text-center font-extrabold text-emerald-700 dark:text-emerald-300">
            ${age.valid
              ? `${age.years} বছর ${age.months} মাস ${age.days} দিন <span class="text-slate-400 text-[10px] font-normal">(${age.totalDays} দিন)</span>`
              : `<span class="text-rose-500">জন্মতারিখ দিন</span>`}
          </td>
        </tr>
      `;
    }).join('');

    container.innerHTML = `
      <table class="w-full text-xs border-collapse formal-table">
        <thead>
          <tr>
            <th class="w-14 text-center">রোল</th>
            <th>ইউনিক আইডি</th>
            <th>শিক্ষার্থীর নাম</th>
            <th class="text-center">শ্রেণী ও বিভাগ</th>
            <th class="text-center">জন্মতারিখ (ইনলাইন এডিট)</th>
            <th class="text-center">নিখুঁত বয়স (${refDate} অনুযায়ী)</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    `;
  },

  async updateStudentDOBInline(recordId, newDob) {
    const s = this.students.find(x => x.recordId === recordId);
    if (!s) return;
    s.dob = newDob;
    await this.db.put('students', s);
    this.students = await this.db.getAll('students');
    this.renderAgeCalculatorTable();
    this.renderStudentTable();
    this.toast(`শিক্ষার্থী ${s.nameBn}-এর জন্মতারিখ আপডেট হয়েছে!`);
  },

  resetAgeFilters() {
    const minEl = document.getElementById('age-min-yr');
    const maxEl = document.getElementById('age-max-yr');
    const srch = document.getElementById('age-search');
    if (minEl) minEl.value = '';
    if (maxEl) maxEl.value = '';
    if (srch) srch.value = '';
    this.renderAgeCalculatorTable();
  },

  exportAgeListExcel() {
    const refDate = document.getElementById('age-ref-date')?.value || new Date().toISOString().slice(0, 10);
    const list = this.getFilteredStudents('ALL', 'ALL').map(s => {
      const age = this.calculateExactAge(s.dob, refDate);
      return {
        UniqueID: s.uid,
        Roll: s.roll,
        NameBn: s.nameBn,
        Class: CLASS_LABELS_BN[s.cls],
        Group: GROUP_LABELS_BN[s.group],
        DOB: s.dob,
        AgeYears: age.valid ? age.years : '',
        AgeMonths: age.valid ? age.months : '',
        AgeDays: age.valid ? age.days : '',
        TotalDays: age.valid ? age.totalDays : ''
      };
    });
    const ws = XLSX.utils.json_to_sheet(list);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Student_Ages');
    XLSX.writeFile(wb, `Student_Age_Report_${this.session}.xlsx`);
  },

  printAgeList() {
    const container = document.getElementById('age-table-container');
    if (!container || !container.innerHTML) return;
    const refDate = document.getElementById('age-ref-date')?.value || '';
    const header = this.buildPrintSchoolHeader(`শিক্ষার্থীর বয়স ও জন্মতারিখ রিপোর্ট (ভিত্তি তারিখ: ${refDate}) — শিক্ষাবর্ষ: ${this.session}`);
    this.printHTML(header + container.innerHTML, false);
  },

  /* ==================== MODULE 10: TESTIMONIAL, TC & FEE RECEIPT GENERATOR ==================== */
  /* ==================== MODULE 10: প্রশংসাপত্র • টিসি • বেতন/ফি রশিদ ==================== */
  _certInit: false,
  _certDocBound: false,

  switchCertSubTab(type) {
    this.currentCertType = type;
    ['testimonial', 'tc', 'receipt'].forEach(t => {
      const btn = document.getElementById(`cert-btn-${t}`);
      if (btn) {
        btn.classList.toggle('active', t === type);
        btn.setAttribute('aria-pressed', t === type ? 'true' : 'false');
      }
    });
    const isReceipt = type === 'receipt';
    const show = (id, on) => { const el = document.getElementById(id); if (el) el.classList.toggle('hidden', !on); };
    show('cert-extra-fields', !isReceipt);
    show('cert-fee-fields', isReceipt);
    show('cert-f-exam', type === 'testimonial');
    show('cert-f-gpa', type === 'testimonial');
    show('cert-f-reason', type === 'tc');
    show('cert-print-btn', !isReceipt);

    const titles = { testimonial: 'প্রশংসাপত্র (Testimonial)', tc: 'বিদ্যালয় ছাড়পত্র (TC)', receipt: 'বেতন ও ফি রশিদ' };
    const tt = document.getElementById('cert-preview-title');
    if (tt) tt.textContent = `লাইভ প্রিভিউ — ${titles[type]}`;
    const note = document.getElementById('cert-orient-note');
    if (note) {
      note.textContent = isReceipt
        ? 'রশিদ A4 পেজে প্রিন্ট হবে — ফ্রেম সংখ্যা ও পেজের দিক ডানের সেটিং থেকে বদলানো যাবে।'
        : 'এই সনদ A4 Landscape (আড়াআড়ি) মোডে প্রিন্ট হবে — প্রিন্ট ডায়ালগে Margins: Default, Scale: 100% রাখুন।';
    }
    const box = document.getElementById('certificate-preview-box');
    if (box) delete box.dataset.userZoom;
    const zr = document.getElementById('cert-zoom');
    if (zr) zr.value = 0;
    this.updateZoomLabel();

    if (!this._certDocBound) {
      this._certDocBound = true;
      document.addEventListener('click', (e) => {
        if (!e.target.closest('#cert-search-wrap')) document.getElementById('cert-search-results')?.classList.add('hidden');
      });
    }
    if (isReceipt) this.initFeeUI();
    this.populateCertificateStudents();
  },

  onCertFilterChange() {
    if (this.feeSel) this.feeSel.clear();
    this.populateCertificateStudents();
  },

  populateCertificateStudents() {
    if (!this._certInit) {
      this._certInit = true;
      return this.switchCertSubTab(this.currentCertType || 'testimonial');
    }
    const cls = document.getElementById('cert-class')?.value || '10';
    const grp = document.getElementById('cert-group')?.value || 'ALL';
    const list = this.getFilteredStudents(cls, grp);
    const sel = document.getElementById('cert-student');
    if (!sel) return;

    const prev = sel.value;
    sel.innerHTML = list.map(s => `<option value="${s.uid}">রোল ${s.roll} - ${this.esc(s.nameBn)} (${this.esc(s.nameEn)})</option>`).join('');
    if (prev && list.some(s => s.uid === prev)) sel.value = prev;
    const dEl = document.getElementById('cert-date');
    if (dEl && !dEl.value) dEl.value = this.todayStr();

    this.renderCertStudentCard();
    if (this.currentCertType === 'receipt') this.renderFeeMultiList();
    this.renderCertificatePreview();
  },

  onCertStudentChange() {
    this.renderCertStudentCard();
    this.renderCertificatePreview();
  },

  getCertStudent() {
    const uid = document.getElementById('cert-student')?.value;
    return this.students.find(s => s.session === this.session && s.uid === uid) || null;
  },

  renderCertStudentCard() {
    const el = document.getElementById('cert-stu-card');
    if (!el) return;
    const sel = document.getElementById('cert-student');
    const stu = this.getCertStudent();
    if (!stu) {
      el.innerHTML = `<div class="cm-empty">এই শ্রেণী/বিভাগে কোনো শিক্ষার্থী নেই। উপরে সার্চ করুন অথবা শ্রেণী বদলান।</div>`;
      return;
    }
    const idx = sel ? sel.selectedIndex : 0;
    const total = sel ? sel.options.length : 1;
    el.innerHTML = `
      <img src="${stu.photo || ''}" alt="" class="cm-stu-photo" />
      <div class="min-w-0 flex-1">
        <div class="font-extrabold text-[15px] leading-tight truncate">${this.esc(stu.nameBn)}</div>
        <div class="text-[11px] text-slate-500 truncate">${this.esc(stu.nameEn)}</div>
        <div class="flex flex-wrap gap-1 mt-1.5">
          <span class="cm-chip font-mono">ID ${this.esc(stu.uid)}</span>
          <span class="cm-chip">${CLASS_LABELS_BN[stu.cls]}</span>
          <span class="cm-chip">${GROUP_LABELS_BN[stu.group] || this.esc(stu.group)}</span>
          <span class="cm-chip">রোল ${this.esc(stu.roll)}</span>
        </div>
      </div>
      <div class="cm-stepper">
        <button type="button" onclick="App.stepCertStudent(-1)" title="আগের শিক্ষার্থী" ${idx <= 0 ? 'disabled' : ''}>◀</button>
        <span>${this.bnNum(idx + 1)}/${this.bnNum(total)}</span>
        <button type="button" onclick="App.stepCertStudent(1)" title="পরের শিক্ষার্থী" ${idx >= total - 1 ? 'disabled' : ''}>▶</button>
      </div>`;
  },

  stepCertStudent(delta) {
    const sel = document.getElementById('cert-student');
    if (!sel || !sel.options.length) return;
    const ni = Math.min(sel.options.length - 1, Math.max(0, sel.selectedIndex + delta));
    if (ni === sel.selectedIndex) return;
    sel.selectedIndex = ni;
    this.onCertStudentChange();
  },

  /* ---------- যেকোনো শ্রেণীর শিক্ষার্থী খুঁজে বের করা (নাম / আইডি / রোল) ---------- */
  certSearch() {
    const inp = document.getElementById('cert-search');
    const box = document.getElementById('cert-search-results');
    if (!inp || !box) return;
    const q = inp.value.trim().toLowerCase();
    if (!q) { box.classList.add('hidden'); return; }
    const hits = this.students
      .filter(s => s.session === this.session)
      .filter(s => [s.nameBn, s.nameEn, s.uid].some(x => String(x || '').toLowerCase().includes(q)) || String(s.roll) === q)
      .sort((a, b) => Number(a.cls) - Number(b.cls) || a.roll - b.roll);
    if (!hits.length) {
      box.innerHTML = `<div class="p-3 text-xs text-rose-500 font-bold">কোনো শিক্ষার্থী পাওয়া যায়নি।</div>`;
      box.classList.remove('hidden');
      return;
    }
    box.innerHTML = hits.slice(0, 8).map(s => `
      <button type="button" onclick="App.pickCertStudent('${s.uid}')" class="cm-hit">
        <img src="${s.photo || ''}" alt="" />
        <span class="min-w-0 flex-1 text-left">
          <span class="block font-bold text-[13px] truncate">${this.esc(s.nameBn)}</span>
          <span class="block text-[11px] text-slate-500 truncate">ID ${this.esc(s.uid)} • ${CLASS_LABELS_BN[s.cls]} • রোল ${this.esc(s.roll)}</span>
        </span>
      </button>`).join('') + (hits.length > 8 ? `<div class="px-3 py-1.5 text-[11px] text-slate-400">আরও ${this.bnNum(hits.length - 8)} জন আছে — আরও নির্দিষ্ট করে লিখুন</div>` : '');
    box.classList.remove('hidden');
  },

  onCertSearchKey(e) {
    if (e.key === 'Enter') {
      const first = document.querySelector('#cert-search-results .cm-hit');
      if (first) first.click();
    } else if (e.key === 'Escape') {
      document.getElementById('cert-search-results')?.classList.add('hidden');
    }
  },

  pickCertStudent(uid) {
    const stu = this.students.find(s => s.session === this.session && s.uid === uid);
    if (!stu) return;
    const clsEl = document.getElementById('cert-class');
    const grpEl = document.getElementById('cert-group');
    if (clsEl.value !== stu.cls) { clsEl.value = stu.cls; if (this.feeSel) this.feeSel.clear(); }
    this.syncSmartGroupFilter('cert-class', 'cert-group', true);
    if (grpEl) {
      const hasOpt = Array.from(grpEl.options).some(o => o.value === stu.group);
      grpEl.value = hasOpt ? stu.group : 'ALL';
    }
    this.populateCertificateStudents();
    const sel = document.getElementById('cert-student');
    if (sel) sel.value = uid;
    if (this.currentCertType === 'receipt' && this.feeMode === 'multi') this.feeSel.add(uid);
    this.onCertStudentChange();
    if (this.currentCertType === 'receipt') this.renderFeeMultiList();
    const inp = document.getElementById('cert-search');
    if (inp) inp.value = '';
    document.getElementById('cert-search-results')?.classList.add('hidden');
  },

  /* ---------- প্রিভিউ জুম ---------- */
  setCertZoom(v) {
    const box = document.getElementById('certificate-preview-box');
    if (!box) return;
    const z = Number(v) / 100;
    if (z > 0) box.dataset.userZoom = String(z); else delete box.dataset.userZoom;
    this.fitPreview(box, box.dataset.landscape === '1');
    this.updateZoomLabel();
  },
  resetCertZoom() {
    const zr = document.getElementById('cert-zoom');
    if (zr) zr.value = 0;
    this.setCertZoom(0);
  },
  updateZoomLabel() {
    const lb = document.getElementById('cert-zoom-label');
    const zr = document.getElementById('cert-zoom');
    if (!lb || !zr) return;
    lb.textContent = Number(zr.value) > 0 ? `${this.bnNum(zr.value)}%` : 'অটো ফিট';
  },

  /* ---------- জিপিএ ও ভেরিফিকেশন কোড ---------- */
  getCertGpa(stu) {
    const custom = (document.getElementById('cert-gpa-custom')?.value || '').trim();
    if (custom) return { text: custom, qr: this.bnToEnDigits(custom) };
    try {
      const { results } = this.computeClassResults(stu.cls, stu.group, 'Annual');
      const r = results.find(x => x.stu.uid === stu.uid);
      if (r && r.totalMarks > 0 && r.passed) return { text: `${r.gpa.toFixed(2)} (গ্রেড: ${r.lg})`, qr: r.gpa.toFixed(2) };
    } catch (e) {}
    return { text: '__________', qr: '' };
  },

  certVerifyCode(stu, serial) {
    const s = `${stu.uid}|${this.bnToEnDigits(serial)}|${this.settings.eiin}|${stu.nameEn}`;
    let h1 = 5381, h2 = 52711;
    for (let i = 0; i < s.length; i++) {
      const c = s.charCodeAt(i);
      h1 = ((h1 * 33) ^ c) >>> 0;
      h2 = ((h2 * 31) + c * (i + 7)) >>> 0;
    }
    const a = h1.toString(36).toUpperCase().padStart(4, '0').slice(-4);
    const b = h2.toString(36).toUpperCase().padStart(4, '0').slice(-4);
    return `${a}-${b}`;
  },

  certDateBn() {
    const v = document.getElementById('cert-date')?.value || this.todayStr();
    const d = new Date(v + 'T00:00:00');
    return isNaN(d.getTime()) ? new Date().toLocaleDateString('bn-BD') : d.toLocaleDateString('bn-BD');
  },

  renderCertificatePreview() {
    const box = document.getElementById('certificate-preview-box');
    if (!box) return;
    if (this.currentCertType === 'receipt') return this.renderFeePreview();

    const stu = this.getCertStudent();
    if (!stu) {
      box.innerHTML = `<div class="cm-empty py-14">👈 বাম পাশ থেকে একজন শিক্ষার্থী নির্বাচন করুন — সনদের লাইভ প্রিভিউ এখানে দেখা যাবে।</div>`;
      return;
    }
    const gpa = this.getCertGpa(stu);
    box.innerHTML = this.currentCertType === 'testimonial'
      ? this.buildTestimonialHTML(stu, gpa)
      : this.buildTCHTML(stu);
    this.fitPreview(box, true);
  },

  buildTestimonialHTML(stu, gpa) {
    const serial = document.getElementById('cert-serial')?.value || '';
    const examPass = document.getElementById('cert-exam-pass')?.value || '';
    const vc = this.certVerifyCode(stu, serial);
    // QR এর ভেতরে শুধু ASCII তথ্য — বাংলা অক্ষর থাকলে আগে QR আসত না
    const qrUrl = this.generateQRDataURL(
      `ID:${stu.uid}|TESTIMONIAL|N:${stu.nameEn}|C:${stu.cls}|R:${stu.roll}|GPA:${gpa.qr || 'NA'}|SL:${this.bnToEnDigits(serial)}|EIIN:${this.settings.eiin}|VC:${vc}`, 300);
    const e = (v) => this.esc(v);
    const gpaText = (typeof gpa === 'string') ? gpa : gpa.text;

    const cert = `
      <div class="cert">
        ${this.buildCertHeader(stu, `স্মারক নং: ${e(serial) || '—'}`)}
        <div class="cert-title"><span>প্রশংসাপত্র (TESTIMONIAL)</span></div>
        <div class="cert-body">
          <p style="margin:0">
            এই মর্মে প্রত্যয়ন করা যাইতেছে যে, <strong>${e(stu.nameBn)}</strong> (ইংরেজি: <strong>${e(stu.nameEn)}</strong>),
            পিতা: <strong>${e(stu.father)}</strong>, মাতা: <strong>${e(stu.mother)}</strong>, ইউনিক আইডি: <strong>${e(stu.uid)}</strong>, জন্ম তারিখ: <strong>${e(stu.dob || '-')}</strong>,
            এই বিদ্যালয়ের ${CLASS_LABELS_BN[stu.cls]} (${GROUP_LABELS_BN[stu.group] || e(stu.group)}) শাখার রোল নং <strong>${e(stu.roll)}</strong>-এর একজন নিয়মিত শিক্ষার্থী ছিল।
            সে অত্র প্রতিষ্ঠান হইতে <strong>${e(examPass)}</strong>-এ অংশগ্রহণ করিয়া জিপিএ <strong>${e(gpaText)}</strong> লাভ করিয়া উত্তীর্ণ হইয়াছে।
          </p>
          <p style="margin:0">
            আমার জানামতে সে বিদ্যালয়ের কোনো শৃঙ্খলাবিরোধী কাজে লিপ্ত ছিল না; বরং তাহার চরিত্র ও নৈতিক গঠন অত্যন্ত সন্তোষজনক ছিল।
            আমি তাহার সর্বাঙ্গীন কল্যাণ ও উজ্জ্বল ভবিষ্যৎ জীবন কামনা করি।
          </p>
        </div>
        <div class="cert-foot">
          <div class="cert-qr">
            ${qrUrl ? `<img src="${qrUrl}" alt="QR" />` : `<div class="cert-noqr">QR</div>`}
            <div>
              <div class="cert-qr-t">অনলাইন ভেরিফিকেশন</div>
              <div>সিকিউরড ডিজিটাল প্রশংসাপত্র</div>
              <div class="cert-vc">কোড: ${vc}</div>
            </div>
          </div>
          <div class="cert-sig">
            ${this.settings.hmSig ? `<img src="${this.settings.hmSig}" alt="" />` : `<div class="sp"></div>`}
            <div class="ln">প্রধান শিক্ষক</div>
          </div>
        </div>
      </div>`;
    return this.buildSheets([1], 1, 1, () => cert, { landscape: true, cellStyle: 'padding:0;border:0' });
  },

  buildTCHTML(stu) {
    const serial = document.getElementById('cert-serial')?.value || '';
    const reason = document.getElementById('cert-tc-reason')?.value || '';
    const vc = this.certVerifyCode(stu, serial);
    const qrUrl = this.generateQRDataURL(
      `ID:${stu.uid}|TC|N:${stu.nameEn}|C:${stu.cls}|R:${stu.roll}|SL:${this.bnToEnDigits(serial)}|EIIN:${this.settings.eiin}|VC:${vc}`, 300);
    const e = (v) => this.esc(v);

    const cert = `
      <div class="cert">
        ${this.buildCertHeader(stu, `টিসি নং: ${e(serial) || '—'}`)}
        <div class="cert-title"><span>বিদ্যালয় ছাড়পত্র (TRANSFER CERTIFICATE - TC)</span></div>
        <div class="cert-body">
          <div class="cert-det">
            <div><strong>শিক্ষার্থীর নাম:</strong> ${e(stu.nameBn)}</div>
            <div><strong>পিতার নাম:</strong> ${e(stu.father)}</div>
            <div><strong>মাতার নাম:</strong> ${e(stu.mother)}</div>
            <div><strong>জন্ম তারিখ:</strong> ${e(stu.dob || '-')}</div>
            <div><strong>শ্রেণী ও বিভাগ:</strong> ${CLASS_LABELS_BN[stu.cls]} (${GROUP_LABELS_BN[stu.group] || e(stu.group)})</div>
            <div><strong>রোল নং:</strong> ${e(stu.roll)}</div>
            <div><strong>ইউনিক আইডি:</strong> ${e(stu.uid)}</div>
            <div><strong>শিক্ষাবর্ষ:</strong> ${e(stu.session)}</div>
            <div><strong>মোবাইল:</strong> ${e(stu.mobile || '-')}</div>
          </div>
          <p style="margin:0">
            প্রত্যয়ন করা যাইতেছে যে, উপরোক্ত শিক্ষার্থী এই বিদ্যালয়ের একজন নিয়মিত শিক্ষার্থী ছিল। বিদ্যালয়ের হিসাব অনুযায়ী তাহার সমস্ত পাওনা পরিশোধ করা হইয়াছে এবং তাহার চরিত্র সন্তোষজনক।
            সে অন্য কোনো স্বীকৃত বিদ্যালয়ে ভর্তি হইতে ইচ্ছুক হওয়ায় তাহাকে অত্র বিদ্যালয় হইতে ছাড়পত্র প্রদান করা হইল। বিদ্যালয় ত্যাগের কারণ: <strong>${e(reason)}</strong>।
            আমি তাহার ভবিষ্যৎ জীবনের সাফল্য কামনা করি।
          </p>
        </div>
        <div class="cert-foot">
          <div class="cert-qr">
            ${qrUrl ? `<img src="${qrUrl}" alt="QR" />` : `<div class="cert-noqr">QR</div>`}
            <div>
              <div class="cert-qr-t">টিসি ভেরিফিকেশন QR</div>
              <div>বৈধ ছাড়পত্র</div>
              <div class="cert-vc">কোড: ${vc}</div>
            </div>
          </div>
          <div class="cert-sig"><div class="sp"></div><div class="ln">ক্লাস শিক্ষক</div></div>
          <div class="cert-sig">
            ${this.settings.hmSig ? `<img src="${this.settings.hmSig}" alt="" />` : `<div class="sp"></div>`}
            <div class="ln">প্রধান শিক্ষক</div>
          </div>
        </div>
      </div>`;
    return this.buildSheets([1], 1, 1, () => cert, { landscape: true, cellStyle: 'padding:0;border:0' });
  },

  printCertificateNow() {
    const stu = this.getCertStudent();
    if (!stu) return this.toast('প্রথমে একজন শিক্ষার্থী নির্বাচন করুন!', 'error');
    const box = document.getElementById('certificate-preview-box');
    if (!box || !box.innerHTML.trim()) return;
    this.printHTML(box.innerHTML, true);
  },

  /* ==================== BACKUP, RESTORE & DYNAMIC PRINT ENGINE ==================== */
  /** সম্পূর্ণ ব্যাকআপের JSON-অবজেক্ট (ম্যানুয়াল ডাউনলোড ও Drive-এর দৈনিক অটো-ব্যাকআপ — দুটোতেই হুবহু একই) */
  async buildBackupPayload() {
    return {
      meta: { app: 'SchoolERP_BD_v5', exportedAt: new Date().toISOString() },
      settings: this.settings,
      students: await this.db.getAll('students'),
      subjects: await this.db.getAll('subjects'),
      attendance: await this.db.getAll('attendance'),
      marks: await this.db.getAll('marks'),
      qrattendance: await this.db.getAll('qrattendance'),
      fees: await this.db.getAll('fees'),
      users: await this.db.getAll('users'),          // ধাপ ১
      auditlog: await this.db.getAll('auditlog'),    // ধাপ ১
      gatelog: await this.db.getAll('gatelog')       // ধাপ ২
    };
  },

  async exportFullBackup() {
    const nowStr = new Date().toLocaleString('bn-BD');
    this.settings.lastBackup = nowStr;
    await this.db.put('settings', this.settings);
    const lbl = document.getElementById('last-backup-label');
    if (lbl) lbl.textContent = nowStr;

    const payload = await this.buildBackupPayload();

    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `School_Full_Backup_${this.settings.eiin}_${new Date().toISOString().slice(0,10)}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 3000);      // সাথে সাথে revoke করলে কিছু ব্রাউজারে ডাউনলোড ফেল করত
    this.toast('সম্পূর্ণ ডাটাবেস ব্যাকআপ (.JSON) ডাউনলোড সম্পন্ন হয়েছে!');
  },

  async importFullBackup(event) {
    const input = event.target;
    const file = input.files[0];
    input.value = ''; // একই ফাইল আবার বাছাই করা গেলে যেন onchange কাজ করে
    if (!file) return;
    if (!(await this.confirmBox('ব্যাকআপ ফাইল রিস্টোর করলে বর্তমান ডাটা আপডেট হবে। আপনি কি নিশ্চিত?', { title: 'ব্যাকআপ রিস্টোর', icon: '💾', danger: true, confirmText: 'রিস্টোর করুন' }))) return;

    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const data = JSON.parse(e.target.result);
        if (!data || typeof data !== 'object' || !data.meta || data.meta.app !== 'SchoolERP_BD_v5') {
          throw new Error('format');
        }
        if (data.settings) { data.settings.id = 'main'; await this.db.put('settings', data.settings); }
        if (Array.isArray(data.students)) {
          await this.db.clear('students');
          await this.db.bulkPut('students', data.students);
        }
        if (Array.isArray(data.subjects)) {
          await this.db.clear('subjects');
          await this.db.bulkPut('subjects', data.subjects);
        }
        if (Array.isArray(data.attendance)) {
          await this.db.clear('attendance');
          await this.db.bulkPut('attendance', data.attendance);
        }
        if (Array.isArray(data.marks)) {
          await this.db.clear('marks');
          await this.db.bulkPut('marks', data.marks);
        }
        if (Array.isArray(data.qrattendance)) {
          await this.db.clear('qrattendance');
          await this.db.bulkPut('qrattendance', data.qrattendance);
        }
        if (Array.isArray(data.fees)) {
          await this.db.clear('fees');
          await this.db.bulkPut('fees', data.fees);
        }
        if (Array.isArray(data.gatelog)) {                         // ধাপ ২: গেট হাজিরা (পুরোনো ব্যাকআপে এই কী না থাকলে ছোঁয়া হয় না)
          await this.db.clear('gatelog');
          await this.db.bulkPut('gatelog', data.gatelog);
        }
        // ধাপ ১: ভূমিকা ও লগ — রিস্টোর এগুলো মুছে না, শুধু যোগ/হালনাগাদ করে (কারও অ্যাক্সেস বা লগ যেন হারিয়ে না যায়)।
        // ভূমিকা পুনঃস্থাপন শুধু অ্যাডমিন করতে পারেন।
        if (Array.isArray(data.users) && data.users.length && (typeof this.isAdmin !== 'function' || this.isAdmin())) await this.db.bulkPut('users', data.users);
        if (Array.isArray(data.auditlog) && data.auditlog.length && (typeof this.isAdmin !== 'function' || this.isAdmin())) { this._auditWriting = true; try { await this.db.bulkPut('auditlog', data.auditlog); } finally { this._auditWriting = false; } }
        await this.loadAllFromDB();
        this.applyTheme(this.settings.theme || 'light');
        this.renderSessionSelectors();
        this.bindSettingUI();
        this.syncAllUI();
        this.toast('১০০% ডাটা সফলভাবে রিস্টোর ও সিঙ্ক হয়েছে!');
      } catch (err) {
        this.toast('ব্যাকআপ ফাইলটি সঠিক নয়!', 'error');
      }
      event.target.value = '';
    };
    reader.readAsText(file);
  },

  buildPrintSchoolHeader(subTitleHtml) {
    return `
      <div class="text-center border-b-2 border-blue-900 pb-2 mb-3">
        <div class="flex items-center justify-center gap-3">
          ${this.settings.logo ? `<img src="${this.settings.logo}" class="w-12 h-12 object-contain" />` : ''}
          <div>
            <h1 class="text-lg font-extrabold text-blue-950">${this.esc(this.settings.nameBn)}</h1>
            <p class="text-xs text-slate-600">${this.esc(this.settings.address)} | EIIN: ${this.esc(this.settings.eiin)}</p>
          </div>
        </div>
        <div class="mt-1 font-bold text-xs bg-blue-50 text-blue-950 inline-block px-4 py-1 rounded-lg border border-blue-300">
          ${subTitleHtml}
        </div>
      </div>
    `;
  },

  /**
   * ফিক্সড প্রিন্ট ইঞ্জিন: ডাইনামিক @page স্টাইল ইনজেক্ট করার ফলে Portrait ও Landscape শতভাগ কাজ করবে
   */
  printHTML(htmlContent, landscape = false) {
    let pageStyle = document.getElementById('dynamic-print-page-style');
    if (!pageStyle) {
      pageStyle = document.createElement('style');
      pageStyle.id = 'dynamic-print-page-style';
      document.head.appendChild(pageStyle);
    }
    pageStyle.textContent = `@page { size: A4 ${landscape ? 'landscape' : 'portrait'}; margin: 5mm; }`;

    const stage = document.getElementById('print-stage');
    stage.innerHTML = htmlContent;

    const imgs = Array.from(stage.querySelectorAll('img'));
    const imgsReady = Promise.all(
      imgs.map(img => {
        if (img.complete) return Promise.resolve();
        return new Promise(res => {
          img.onload = res;
          img.onerror = res;
        });
      })
    );
    const fontsReady = (document.fonts && document.fonts.ready) ? document.fonts.ready.catch(() => {}) : Promise.resolve();
    Promise.all([imgsReady, fontsReady]).then(() => {
      // ৯ম–১০ম মার্কশিট: প্রিন্ট-স্টেজ সাধারণত লুকানো থাকে, তাই মাপার জন্য কিছুক্ষণ স্ক্রিনের বাইরে দেখিয়ে ফিট করা হয়
      if (stage.querySelector('[data-ms-fit]')) {
        const prevStyle = stage.getAttribute('style');
        stage.style.cssText = 'display:block !important;position:absolute;left:-10000px;top:0;visibility:hidden;width:210mm';
        this.fitMarksheetPages(stage);
        if (prevStyle === null) stage.removeAttribute('style'); else stage.setAttribute('style', prevStyle);
      }
      setTimeout(() => {
        window.print();
      }, 200);
    });
  },


});


Object.assign(App, {
  buildSheets(items, cols, rows, cellFn, opts = {}) {
    const per = cols * rows;
    const orient = opts.landscape ? 'landscape' : 'portrait';
    const cellStyle = opts.cellStyle || '';
    // rowH দিলে প্রতিটি সারির উচ্চতা নির্দিষ্ট থাকে এবং বাকি জায়গা সারিগুলোর মাঝে সমানভাবে ভাগ হয় (কার্ডের ভেতরে ফাঁকা পড়ে না)
    const rowsCss = opts.rowH ? `repeat(${rows},${opts.rowH}mm)` : `repeat(${rows},1fr)`;
    const alignCss = opts.rowH ? 'align-content:space-evenly;' : '';
    const pages = [];
    for (let i = 0; i < items.length; i += per) pages.push(items.slice(i, i + per));
    return pages.map(chunk => `
      <div class="a4-sheet ${orient}" style="grid-template-columns:repeat(${cols},1fr);grid-template-rows:${rowsCss};${alignCss}">
        ${chunk.map(it => `<div class="a4-cell" style="${cellStyle}">${cellFn(it)}</div>`).join('')}
      </div>`).join('');
  },
  fitPreview(box, landscape = false) {
    if (!box) return;
    box.classList.add('preview-zoom');
    const sheetPx = (landscape ? 287 : 200) * 3.7795;
    const avail = Math.max(260, box.getBoundingClientRect().width - 56);
    const user = parseFloat(box.dataset.userZoom || '0');
    const z = user > 0 ? user : Math.min(1, avail / sheetPx);
    box.style.setProperty('--pz', z.toFixed(3));
    box.dataset.landscape = landscape ? '1' : '0';
  },
  esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  },
  bnNum(n) {
    return String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
  },
  buildCertHeader(stu, metaLeft) {
    const s = this.settings;
    const e = (v) => this.esc(v);
    return `
      <div class="cert-f1"></div><div class="cert-f2"></div>
      <i class="cert-corner tl"></i><i class="cert-corner tr"></i><i class="cert-corner bl"></i><i class="cert-corner br"></i>
      ${s.logo ? `<img class="cert-wm" src="${s.logo}" alt="" />` : ''}
      <div class="cert-head">
        <div class="cert-lg">${s.logo ? `<img src="${s.logo}" alt="" />` : ''}</div>
        <div class="cert-hc">
          <div class="cert-sn">${e(s.nameBn)}</div>
          <div class="cert-se">${e(s.nameEn)}</div>
          <div class="cert-sa">${e(s.address)}${s.eiin ? ' • EIIN: ' + e(s.eiin) : ''}${s.estd ? ' • স্থাপিত: ' + e(s.estd) : ''}</div>
        </div>
        <div class="cert-ph">${stu.photo ? `<img src="${stu.photo}" alt="" />` : ''}</div>
      </div>
      <div class="cert-meta"><span>${metaLeft}</span><span>তারিখ: ${this.certDateBn()}</span></div>`;
  },

  MONTHS_BN: ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'],
  feeItems: null,
  fees: [],
  feeSel: new Set(),
  feeMode: 'single',
  _feeTimer: null,
  _feeBusy: false,
  FEE_PRESETS: ['মাসিক বেতন', 'পরীক্ষা ফি', 'ভর্তি ফি', 'সেশন চার্জ', 'উন্নয়ন ফি', 'লাইব্রেরি ফি', 'আইডি কার্ড ফি', 'ক্রীড়া ফি', 'বিলম্ব ফি', 'অন্যান্য'],
  FEE_METHODS: ['হাতে নগদ', 'বিকাশ', 'নগদ (Nagad)', 'রকেট', 'ব্যাংক / চেক', 'অন্যান্য'],
  BN_W: ['শূন্য','এক','দুই','তিন','চার','পাঁচ','ছয়','সাত','আট','নয়','দশ','এগার','বার','তের','চৌদ্দ','পনের','ষোল','সতের','আঠার','ঊনিশ','বিশ','একুশ','বাইশ','তেইশ','চব্বিশ','পঁচিশ','ছাব্বিশ','সাতাশ','আটাশ','ঊনত্রিশ','ত্রিশ','একত্রিশ','বত্রিশ','তেত্রিশ','চৌত্রিশ','পঁয়ত্রিশ','ছত্রিশ','সাঁইত্রিশ','আটত্রিশ','ঊনচল্লিশ','চল্লিশ','একচল্লিশ','বিয়াল্লিশ','তেতাল্লিশ','চুয়াল্লিশ','পঁয়তাল্লিশ','ছেচল্লিশ','সাতচল্লিশ','আটচল্লিশ','ঊনপঞ্চাশ','পঞ্চাশ','একান্ন','বায়ান্ন','তিপ্পান্ন','চুয়ান্ন','পঞ্চান্ন','ছাপ্পান্ন','সাতান্ন','আটান্ন','ঊনষাট','ষাট','একষট্টি','বাষট্টি','তেষট্টি','চৌষট্টি','পঁয়ষট্টি','ছেষট্টি','সাতষট্টি','আটষট্টি','ঊনসত্তর','সত্তর','একাত্তর','বাহাত্তর','তিয়াত্তর','চুয়াত্তর','পঁচাত্তর','ছিয়াত্তর','সাতাত্তর','আটাত্তর','ঊনআশি','আশি','একাশি','বিরাশি','তিরাশি','চুরাশি','পঁচাশি','ছিয়াশি','সাতাশি','অষ্টাশি','ঊননব্বই','নব্বই','একানব্বই','বিরানব্বই','তিরানব্বই','চুরানব্বই','পঁচানব্বই','ছিয়ানব্বই','সাতানব্বই','আটানব্বই','নিরানব্বই'],

  takaInWordsBn(n) {
    n = Math.round(Number(n || 0) * 100) / 100;
    let taka = Math.floor(n);
    const paisa = Math.round((n - taka) * 100);
    const w = this.BN_W;
    const u1000 = (x) => {
      const h = Math.floor(x / 100), r = x % 100;
      return (h ? w[h] + 'শত' + (r ? ' ' : '') : '') + (r ? w[r] : '');
    };
    if (taka === 0 && !paisa) return 'শূন্য টাকা মাত্র';
    const parts = [];
    const cr = Math.floor(taka / 10000000); taka %= 10000000;
    const lk = Math.floor(taka / 100000); taka %= 100000;
    const th = Math.floor(taka / 1000); taka %= 1000;
    if (cr) parts.push(u1000(cr) + ' কোটি');
    if (lk) parts.push(w[lk] + ' লক্ষ');
    if (th) parts.push(w[th] + ' হাজার');
    if (taka) parts.push(u1000(taka));
    let out = parts.join(' ');
    out = out ? out + ' টাকা' : '';
    if (paisa) out += (out ? ' ' : '') + w[paisa] + ' পয়সা';
    return out + ' মাত্র';
  },
  fmtTk(n) { return Number(n || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); },

  /* ---------- ডাটা সহায়ক (পুরোনো রেকর্ডের সাথেও মিলবে) ---------- */
  _feeGross(f) { return Number(f.total) || 0; },
  _feeDisc(f) { return Number(f.discount) || 0; },
  _feeNet(f) { return f.net != null ? Number(f.net) : this._feeGross(f) - this._feeDisc(f); },
  _feePaid(f) { return f.voided ? 0 : (f.paid != null ? Number(f.paid) : this._feeNet(f)); },
  _feeDue(f) { return f.voided ? 0 : Math.max(0, this._feeNet(f) - this._feePaid(f)); },
  feesFor(uid, month) {
    return this.fees.filter(f => f.session === this.session && f.uid === uid && f.month === month && !f.voided);
  },

  /* ---------- UI ইনিশিয়ালাইজ ---------- */
  initFeeUI() {
    if (!this.feeItems) {
      this.feeItems = [
        { head: 'মাসিক বেতন', desc: '', amount: 0 },
        { head: 'পরীক্ষা ফি', desc: '', amount: 0 }
      ];
    }
    const mEl = document.getElementById('fee-month');
    if (mEl && !mEl.options.length) {
      mEl.innerHTML = this.MONTHS_BN.map((m, i) => `<option value="${i + 1}">${m}</option>`).join('');
      mEl.value = String(new Date().getMonth() + 1);
    }
    const dEl = document.getElementById('fee-date');
    if (dEl && !dEl.value) dEl.value = this.todayStr();
    const meth = document.getElementById('fee-method');
    if (meth && !meth.options.length) meth.innerHTML = this.FEE_METHODS.map(m => `<option>${m}</option>`).join('');
    const noEl = document.getElementById('fee-no');
    if (noEl && (!noEl.value || noEl.dataset.auto !== '0')) {
      noEl.value = this.nextReceiptNo();
      noEl.dataset.auto = '1';
    }
    const pr = document.getElementById('fee-presets');
    if (pr && !pr.children.length) {
      pr.innerHTML = this.FEE_PRESETS.map((p, i) => `<button type="button" class="cm-preset" onclick="App.addFeePreset(${i})">＋ ${p}</button>`).join('');
    }
    this.setFeeMode(this.feeMode, true);
    this.renderFeeItemsEditor();
  },
  nextReceiptNo() {
    const nums = this.fees
      .filter(f => f.session === this.session)
      .map(f => parseInt(String(f.receiptNo || '').split('-').pop(), 10) || 0);
    const next = (nums.length ? Math.max(...nums) : 0) + 1;
    return `MR-${this.session}-${String(next).padStart(4, '0')}`;
  },
  receiptNoAt(base, i) {
    const m = /^(.*?)(\d+)$/.exec(String(base));
    if (!m) return `${base}-${i + 1}`;
    return m[1] + String(Number(m[2]) + i).padStart(m[2].length, '0');
  },
  onFeeNoInput() {
    const noEl = document.getElementById('fee-no');
    if (noEl) noEl.dataset.auto = '0';
    this.onFeeChange();
  },
  onFeeChange(refreshList = false) {
    if (refreshList) this.renderFeeMultiList();
    this.updateFeeSummary();
    clearTimeout(this._feeTimer);
    this._feeTimer = setTimeout(() => this.renderCertificatePreview(), 150);
  },

  setFeeMode(mode, silent = false) {
    this.feeMode = mode === 'multi' ? 'multi' : 'single';
    const multi = this.feeMode === 'multi';
    document.getElementById('fee-mode-single')?.classList.toggle('active', !multi);
    document.getElementById('fee-mode-multi')?.classList.toggle('active', multi);
    document.getElementById('fee-multi-wrap')?.classList.toggle('hidden', !multi);
    document.getElementById('fee-paid-wrap')?.classList.toggle('hidden', multi);
    const cp = document.getElementById('fee-copies');
    if (cp && !silent) cp.value = multi ? '1' : '2';
    if (multi) this.renderFeeMultiList();
    this.updateFeeSummary();
    if (!silent) this.renderCertificatePreview();
  },

  /* ---------- একাধিক শিক্ষার্থী নির্বাচন ---------- */
  renderFeeMultiList() {
    const wrap = document.getElementById('fee-multi-list');
    if (!wrap || this.feeMode !== 'multi') return;
    const cls = document.getElementById('cert-class')?.value || '10';
    const grp = document.getElementById('cert-group')?.value || 'ALL';
    const all = this.getFilteredStudents(cls, grp);
    const allowed = new Set(all.map(s => s.uid));
    [...this.feeSel].forEach(u => { if (!allowed.has(u)) this.feeSel.delete(u); });
    const q = (document.getElementById('fee-multi-search')?.value || '').trim().toLowerCase();
    const list = all.filter(s => !q || [s.nameBn, s.nameEn, s.uid].some(x => String(x || '').toLowerCase().includes(q)) || String(s.roll) === q);
    const month = parseInt(document.getElementById('fee-month')?.value || String(new Date().getMonth() + 1), 10);
    wrap.innerHTML = list.length ? list.map(s => {
      const paid = this.feesFor(s.uid, month).reduce((a, f) => a + this._feePaid(f), 0);
      const due = this.feesFor(s.uid, month).reduce((a, f) => a + this._feeDue(f), 0);
      const chip = paid || due
        ? `<span class="cm-chip ${due ? 'cm-warn' : 'cm-ok'}">${due ? 'বকেয়া ৳' + due : '✔ জমা ৳' + paid}</span>`
        : `<span class="cm-chip">অপরিশোধিত</span>`;
      return `<label class="cm-row ${this.feeSel.has(s.uid) ? 'sel' : ''}">
        <input type="checkbox" ${this.feeSel.has(s.uid) ? 'checked' : ''} onchange="App.toggleFeeSel('${s.uid}', this.checked)" />
        <span class="w-8 text-center font-extrabold">${this.esc(s.roll)}</span>
        <span class="flex-1 min-w-0 truncate font-semibold">${this.esc(s.nameBn)}</span>
        <span class="font-mono text-[11px] text-slate-500">${this.esc(s.uid)}</span>
        ${chip}
      </label>`;
    }).join('') : `<div class="cm-empty">এই শ্রেণী/বিভাগে কোনো শিক্ষার্থী নেই।</div>`;
    this.updateFeeSelCount();
  },
  updateFeeSelCount() {
    const el = document.getElementById('fee-multi-count');
    if (el) el.textContent = `${this.bnNum(this.feeSel.size)} জন নির্বাচিত`;
  },
  toggleFeeSel(uid, on) {
    if (on) this.feeSel.add(uid); else this.feeSel.delete(uid);
    this.renderFeeMultiList();
    this.onFeeChange();
  },
  _feeVisibleUids() {
    const cls = document.getElementById('cert-class')?.value || '10';
    const grp = document.getElementById('cert-group')?.value || 'ALL';
    const q = (document.getElementById('fee-multi-search')?.value || '').trim().toLowerCase();
    return this.getFilteredStudents(cls, grp)
      .filter(s => !q || [s.nameBn, s.nameEn, s.uid].some(x => String(x || '').toLowerCase().includes(q)) || String(s.roll) === q)
      .map(s => s.uid);
  },
  feeSelAll() { this._feeVisibleUids().forEach(u => this.feeSel.add(u)); this.renderFeeMultiList(); this.onFeeChange(); },
  feeSelNone() { this.feeSel.clear(); this.renderFeeMultiList(); this.onFeeChange(); },
  feeSelUnpaid() {
    const month = parseInt(document.getElementById('fee-month')?.value || '1', 10);
    this.feeSel.clear();
    this._feeVisibleUids().forEach(u => { if (!this.feesFor(u, month).length) this.feeSel.add(u); });
    this.renderFeeMultiList();
    this.onFeeChange();
  },
  getFeeTargets() {
    if (this.feeMode === 'single') {
      const s = this.getCertStudent();
      return s ? [s] : [];
    }
    const cls = document.getElementById('cert-class')?.value || '10';
    const grp = document.getElementById('cert-group')?.value || 'ALL';
    return this.getFilteredStudents(cls, grp).filter(s => this.feeSel.has(s.uid));
  },

  /* ---------- খাত তালিকা ---------- */
  renderFeeItemsEditor() {
    const wrap = document.getElementById('fee-items');
    if (!wrap) return;
    wrap.innerHTML = this.feeItems.map((it, i) => `
      <div class="grid grid-cols-12 gap-1.5 items-center">
        <input type="text" value="${this.esc(it.head)}" placeholder="খাত (যেমন: মাসিক বেতন)" oninput="App.onFeeItemInput(${i},'head',this.value)" class="col-span-4 modern-input font-bold text-xs fee-in-head" />
        <input type="text" value="${this.esc(it.desc)}" placeholder="বিবরণ (ঐচ্ছিক)" oninput="App.onFeeItemInput(${i},'desc',this.value)" class="col-span-4 modern-input text-xs" />
        <input type="number" min="0" step="any" value="${it.amount || ''}" placeholder="০" oninput="App.onFeeItemInput(${i},'amount',this.value)" class="col-span-3 modern-input text-xs text-right font-mono font-bold" />
        <button type="button" onclick="App.removeFeeItem(${i})" title="এই খাত মুছুন" class="col-span-1 bg-rose-100 hover:bg-rose-500 hover:text-white text-rose-700 font-extrabold rounded-lg py-1.5 text-xs">✕</button>
      </div>`).join('');
    this.updateFeeSummary();
  },
  onFeeItemInput(i, key, val) {
    if (!this.feeItems[i]) return;
    this.feeItems[i][key] = key === 'amount' ? (Math.max(0, Number(val)) || 0) : val;
    this.onFeeChange();
  },
  addFeeItem(head = '') {
    if (!this.feeItems) this.feeItems = [];
    this.feeItems.push({ head, desc: '', amount: 0 });
    this.renderFeeItemsEditor();
    const rows = document.querySelectorAll('#fee-items .fee-in-head');
    const amts = document.querySelectorAll('#fee-items input[type=number]');
    if (head && amts.length) amts[amts.length - 1].focus(); else if (rows.length) rows[rows.length - 1].focus();
    this.onFeeChange();
  },
  addFeePreset(i) {
    const name = this.FEE_PRESETS[i];
    const empty = this.feeItems.findIndex(it => !it.head && !it.amount);
    if (empty >= 0) { this.feeItems[empty].head = name; this.renderFeeItemsEditor(); this.onFeeChange(); return; }
    this.addFeeItem(name);
  },
  removeFeeItem(i) {
    this.feeItems.splice(i, 1);
    this.renderFeeItemsEditor();
    this.onFeeChange();
  },
  feeValidItems() {
    return (this.feeItems || [])
      .filter(it => Number(it.amount) > 0)
      .map(it => ({ head: (it.head || '').trim() || 'অন্যান্য', desc: (it.desc || '').trim(), amount: Number(it.amount) }));
  },

  getFeeContext() {
    const g = (id) => document.getElementById(id);
    const FL = {
      portrait:  { 1: [1, 1], 2: [1, 2], 3: [1, 3], 4: [2, 2], 6: [2, 3], 8: [2, 4] },
      landscape: { 1: [1, 1], 2: [2, 1], 3: [3, 1], 4: [2, 2], 6: [3, 2], 8: [4, 2] }
    };
    const FS = {
      portrait:  { 1: 14, 2: 12, 3: 11, 4: 10, 6: 9, 8: 8 },
      landscape: { 1: 13, 2: 11.5, 3: 10, 4: 9.5, 6: 8.5, 8: 7.5 }
    };
    const orient = (g('fee-orient')?.value === 'landscape') ? 'landscape' : 'portrait';
    let frames = parseInt(g('fee-frames')?.value || '2', 10);
    if (!FL[orient][frames]) frames = 2;
    const month = parseInt(g('fee-month')?.value || String(new Date().getMonth() + 1), 10);
    const dateISO = g('fee-date')?.value || this.todayStr();
    const items = this.feeValidItems();
    const gross = items.reduce((a, b) => a + b.amount, 0);
    const discount = Math.min(gross, Math.max(0, Number(g('fee-discount')?.value) || 0));
    const net = gross - discount;
    const multi = this.feeMode === 'multi';
    const paidRaw = (g('fee-paid')?.value ?? '').toString().trim();
    let paid = (multi || paidRaw === '') ? net : Math.min(net, Math.max(0, Number(paidRaw) || 0));
    const due = net - paid;
    return {
      orient, frames, layout: FL[orient][frames], baseFs: FS[orient][frames],
      mode: this.feeMode,
      copies: Math.max(1, parseInt(g('fee-copies')?.value || '1', 10)),
      receiptNo: (g('fee-no')?.value || '').trim() || this.nextReceiptNo(),
      month, monthLabel: `${this.MONTHS_BN[month - 1]} - ${this.bnNum(this.session)}`,
      dateISO, dateBn: new Date(dateISO + 'T00:00:00').toLocaleDateString('bn-BD'),
      items, gross, discount, net, paid, due,
      method: g('fee-method')?.value || this.FEE_METHODS[0],
      receivedBy: (g('fee-by')?.value || '').trim(),
      note: (g('fee-note')?.value || '').trim()
    };
  },

  updateFeeSummary() {
    const el = document.getElementById('fee-summary');
    if (!el) return;
    const c = this.getFeeContext();
    const n = this.getFeeTargets().length;
    const row = (l, v, cls = '') => `<div class="cm-sum-row ${cls}"><span>${l}</span><b>${v}</b></div>`;
    el.innerHTML = `
      ${row('মোট ফি (প্রতি শিক্ষার্থী)', '৳ ' + this.fmtTk(c.gross))}
      ${c.discount ? row('ছাড় / মওকুফ', '− ৳ ' + this.fmtTk(c.discount), 'text-amber-600') : ''}
      ${row('প্রদেয় (Net)', '৳ ' + this.fmtTk(c.net), 'cm-sum-net')}
      ${c.mode === 'single' ? row('জমা (পরিশোধিত)', '৳ ' + this.fmtTk(c.paid), 'text-emerald-600') : ''}
      ${c.mode === 'single' && c.due > 0 ? row('বকেয়া', '৳ ' + this.fmtTk(c.due), 'text-rose-600') : ''}
      ${c.mode === 'multi' ? row(`${this.bnNum(n)} জন × ৳${this.fmtTk(c.net)} = সর্বমোট`, '৳ ' + this.fmtTk(c.net * n), 'cm-sum-net') : ''}
      <div class="cm-words">কথায়: ${this.takaInWordsBn(c.mode === 'multi' ? c.net * n : c.paid)}</div>`;
    this.updateFeeSelCount();
  },

  /* ---------- রশিদ এন্ট্রি তৈরি ---------- */
  _feeEntryFromCtx(stu, ctx, no, copy, flag) {
    return {
      stu: { nameBn: stu.nameBn, nameEn: stu.nameEn, uid: stu.uid, cls: stu.cls, group: stu.group, roll: stu.roll },
      receiptNo: no, monthLabel: ctx.monthLabel, month: ctx.month, dateISO: ctx.dateISO,
      items: ctx.items, gross: ctx.gross, discount: ctx.discount, net: ctx.net, paid: ctx.paid, due: ctx.due,
      method: ctx.method, receivedBy: ctx.receivedBy, note: ctx.note, copy, flag
    };
  },
  _feeEntryFromRec(f, copy, flag) {
    return {
      stu: { nameBn: f.nameBn, nameEn: f.nameEn, uid: f.uid, cls: f.cls, group: f.group, roll: f.roll },
      receiptNo: f.receiptNo, monthLabel: f.monthLabel || this.MONTHS_BN[f.month - 1], month: f.month, dateISO: f.date,
      items: f.items || [], gross: this._feeGross(f), discount: this._feeDisc(f), net: this._feeNet(f),
      paid: f.paid != null ? Number(f.paid) : this._feeNet(f), due: Math.max(0, this._feeNet(f) - (f.paid != null ? Number(f.paid) : this._feeNet(f))),
      method: f.method || '', receivedBy: f.receivedBy || '', note: f.note || '', copy, flag
    };
  },
  _feeEntries(targets, ctx, flag, startNo) {
    const out = [];
    targets.forEach((stu, i) => {
      const no = this.receiptNoAt(startNo || ctx.receiptNo, i);
      for (let c = 0; c < ctx.copies; c++) {
        const copy = ctx.copies === 1 ? 'শিক্ষার্থী কপি' : (c % 2 === 0 ? 'অফিস কপি' : 'শিক্ষার্থী কপি');
        out.push(this._feeEntryFromCtx(stu, ctx, no, copy, flag));
      }
    });
    return out;
  },

  buildReceiptSheets(entries, ctx) {
    const [cols, rows] = ctx.layout;
    const e = (v) => this.esc(v);
    const s0 = this.settings;
    const cell = (en) => {
      const st = en.stu;
      const hasDesc = en.items.some(it => it.desc);
      const rowsHtml = en.items.map((it, i) => `
        <tr><td class="sl">${i + 1}</td><td>${e(it.head)}</td>${hasDesc ? `<td>${e(it.desc)}</td>` : ''}<td class="am">${this.fmtTk(it.amount)}</td></tr>`).join('');
      const stamp = en.flag === 'DRAFT' ? ['খসড়া', 'rc-st-draft']
        : en.flag === 'VOID' ? ['বাতিল', 'rc-st-draft']
        : en.due > 0 ? [`বকেয়া ৳${this.fmtTk(en.due)}`, 'rc-st-part']
        : ['পরিশোধিত', 'rc-st-paid'];
      const qr = this.generateQRDataURL(`RCPT:${en.receiptNo}|STU=${st.uid}|MON=${en.month}|PAID=${en.paid}|DUE=${en.due}|DT=${en.dateISO}|EIIN=${s0.eiin}`, 200);
      return `
        <div class="rc" style="--fs:${ctx.baseFs}px">
          ${s0.logo ? `<img class="rc-wm" src="${s0.logo}" alt="" />` : ''}
          <div class="rc-head">
            <div style="display:flex;align-items:center;gap:.6em;min-width:0">
              ${s0.logo ? `<img src="${s0.logo}" alt="" />` : ''}
              <div style="min-width:0"><div class="rc-sn">${e(s0.nameBn)}</div><div class="rc-ad">${e(s0.address)}${s0.eiin ? ' | EIIN: ' + e(s0.eiin) : ''}</div></div>
            </div>
            <span class="rc-badge">${en.copy}${en.flag === 'DUP' ? ' • ডুপ্লিকেট' : ''}</span>
          </div>
          <div class="rc-titlebar"><span class="rc-title">বেতন / ফি আদায় রশিদ</span><span>রশিদ নং: <b class="mono">${e(en.receiptNo)}</b></span><span>তারিখ: <b>${new Date(en.dateISO + 'T00:00:00').toLocaleDateString('bn-BD')}</b></span></div>
          <div class="rc-info">
            <div><b>শিক্ষার্থী:</b> ${e(st.nameBn)}</div>
            <div><b>আইডি:</b> <span class="mono" style="font-weight:800;color:#175e6e">${e(st.uid)}</span></div>
            <div><b>শ্রেণী:</b> ${CLASS_LABELS_BN[st.cls]} | রোল: ${e(st.roll)}</div>
            <div><b>বিভাগ:</b> ${GROUP_LABELS_BN[st.group] || e(st.group)}</div>
            <div style="grid-column:1/-1"><b>কোন মাসের ফি:</b> ${e(en.monthLabel)}</div>
          </div>
          <div class="rc-tbwrap">
            <table class="rc-tbl">
              <thead><tr><th class="sl">#</th><th>খাত</th>${hasDesc ? '<th>বিবরণ</th>' : ''}<th style="text-align:right">টাকা (৳)</th></tr></thead>
              <tbody>${rowsHtml || `<tr><td colspan="${hasDesc ? 4 : 3}" style="text-align:center;color:#94a3b8">কোনো খাত যোগ করা হয়নি</td></tr>`}</tbody>
            </table>
          </div>
          <div class="rc-sum">
            <div><span>মোট ফি</span><b>৳ ${this.fmtTk(en.gross)}</b></div>
            ${en.discount ? `<div><span>ছাড় / মওকুফ</span><b>− ৳ ${this.fmtTk(en.discount)}</b></div>` : ''}
            <div class="rc-net"><span>প্রদেয়</span><b>৳ ${this.fmtTk(en.net)}</b></div>
            <div><span>জমা</span><b>৳ ${this.fmtTk(en.paid)}</b></div>
            ${en.due > 0 ? `<div class="rc-due"><span>বকেয়া</span><b>৳ ${this.fmtTk(en.due)}</b></div>` : ''}
          </div>
          <div class="rc-words"><b>কথায়:</b> ${this.takaInWordsBn(en.paid)}</div>
          <div class="rc-meta">
            ${en.method ? `<span><b>মাধ্যম:</b> ${e(en.method)}</span>` : ''}
            ${en.receivedBy ? `<span><b>গ্রহণকারী:</b> ${e(en.receivedBy)}</span>` : ''}
            ${en.note ? `<span><b>মন্তব্য:</b> ${e(en.note)}</span>` : ''}
          </div>
          <div class="rc-sign">
            <div><div class="sp"></div><div class="ln">আদায়কারী ক্যাশিয়ার</div></div>
            ${qr ? `<img class="rc-qr" src="${qr}" alt="QR" />` : '<span></span>'}
            <div>${s0.hmSig ? `<img src="${s0.hmSig}" alt="" />` : `<div class="sp"></div>`}<div class="ln">প্রধান শিক্ষক / হিসাবরক্ষক</div></div>
          </div>
          <div class="rc-stamp ${stamp[1]}">${stamp[0]}</div>
        </div>`;
    };
    const html = this.buildSheets(entries, cols, rows, cell, { landscape: ctx.orient === 'landscape' });
    return this._fitReceipts(html);
  },

  /* প্রতিটি রশিদের লেখা ফ্রেমের মাপে অটো-ফিট: বেশি খাত হলে ছোট, কম হলে বড় — কিছু কাটা পড়ে না, ফাঁকাও থাকে না */
  _fitReceipts(html) {
    const host = document.createElement('div');
    host.style.cssText = 'position:fixed;left:-99999px;top:0;visibility:hidden';
    host.innerHTML = html;
    document.body.appendChild(host);
    try {
      host.querySelectorAll('.rc').forEach(rc => {
        const base = parseFloat(rc.style.getPropertyValue('--fs')) || 11;
        let fs = base, guard = 0;
        const set = (v) => rc.style.setProperty('--fs', v.toFixed(2) + 'px');
        const fits = () => rc.scrollHeight <= rc.clientHeight + 0.5;
        if (fits()) {
          while (fs < base * 1.45 && guard++ < 60) {
            set(fs + 0.25);
            if (!fits()) { set(fs); break; }
            fs += 0.25;
          }
        } else {
          while (!fits() && fs > 4.5 && guard++ < 120) { fs -= 0.25; set(fs); }
        }
      });
      return host.innerHTML;
    } finally {
      document.body.removeChild(host);
    }
  },

  renderFeePreview() {
    const box = document.getElementById('certificate-preview-box');
    if (!box) return;
    this.updateFeeSummary();
    const ctx = this.getFeeContext();
    const targets = this.getFeeTargets();
    if (!targets.length) {
      box.innerHTML = `<div class="cm-empty py-14">${ctx.mode === 'multi' ? '👈 বাম পাশের তালিকা থেকে এক বা একাধিক শিক্ষার্থী টিক দিন।' : '👈 বাম পাশ থেকে একজন শিক্ষার্থী নির্বাচন করুন।'}</div>`;
      return;
    }
    const per = ctx.layout[0] * ctx.layout[1];
    const showTargets = targets.slice(0, Math.ceil(per / ctx.copies));
    const entries = this._feeEntries(showTargets, ctx, 'DRAFT').slice(0, per);
    let note = '';
    if (!ctx.items.length) note = `<div class="cm-note warn">⚠ কমপক্ষে একটি খাতে টাকার পরিমাণ (০-এর বেশি) দিন।</div>`;
    else if (targets.length > showTargets.length) note = `<div class="cm-note">ℹ প্রিভিউতে শুধু প্রথম পেজ দেখানো হচ্ছে। মোট ${this.bnNum(targets.length)} জনের রশিদ হবে।</div>`;
    box.innerHTML = note + this.buildReceiptSheets(entries, ctx);
    this.fitPreview(box, ctx.orient === 'landscape');
  },

  /* ---------- সংরক্ষণ ও প্রিন্ট ---------- */
  async saveFeePayments(doPrint = false) {
    if (this._feeBusy) return;
    await this.syncBeforeWrite();
    const ctx = this.getFeeContext();
    let targets = this.getFeeTargets();
    if (!targets.length) return this.toast(ctx.mode === 'multi' ? 'তালিকা থেকে অন্তত একজন শিক্ষার্থী টিক দিন!' : 'প্রথমে একজন শিক্ষার্থী নির্বাচন করুন!', 'error');
    if (!ctx.items.length) return this.toast('কমপক্ষে একটি খাতে টাকার পরিমাণ (০-এর বেশি) দিন!', 'error');
    if (ctx.net <= 0) return this.toast('প্রদেয় টাকা ০ — ছাড় মোট ফির সমান বা বেশি হতে পারে না।', 'error');
    if (ctx.mode === 'single' && ctx.paid <= 0) return this.toast('জমার পরিমাণ ০-এর বেশি দিন।', 'error');

    const dup = targets.filter(s => this.feesFor(s.uid, ctx.month).length);
    if (dup.length) {
      const mname = this.MONTHS_BN[ctx.month - 1];
      if (targets.length === 1) {
        const sum = this.feesFor(targets[0].uid, ctx.month).reduce((a, f) => a + this._feePaid(f), 0);
        if (!(await this.confirmBox(`${targets[0].nameBn}-এর ${mname} মাসে আগেই ৳${sum} জমা আছে। তবুও নতুন রশিদ সংরক্ষণ করবেন?`, { title: 'আগেই ফি জমা আছে', icon: '⚠️', confirmText: 'তবুও সংরক্ষণ করুন' }))) return;
      } else {
        if (!(await this.confirmBox(`${this.bnNum(dup.length)} জনের ${mname} মাসে আগেই রশিদ আছে (যেমন: ${dup[0].nameBn})।\n\nতাদের বাদ দিয়ে বাকিদের রশিদ সংরক্ষণ করবেন? (বাতিল করলে কিছুই সংরক্ষণ হবে না)`, { title: 'আগেই রশিদ আছে', icon: '⚠️', confirmText: 'বাদ দিয়ে সংরক্ষণ করুন' }))) return;
        const dset = new Set(dup.map(s => s.uid));
        targets = targets.filter(s => !dset.has(s.uid));
        if (!targets.length) return this.toast('সবার ফি এই মাসে আগেই জমা আছে।', 'warn');
      }
    }
    const nums = targets.map((_, i) => this.receiptNoAt(ctx.receiptNo, i));
    const used = new Set(this.fees.filter(f => f.session === this.session).map(f => f.receiptNo));
    const clash = nums.find(n => used.has(n));
    if (clash) return this.toast(`রশিদ নং ${clash} আগেই ব্যবহৃত হয়েছে। নতুন নম্বর দিন।`, 'error');

    this._feeBusy = true;
    try {
      const batchId = `B${Date.now()}`;
      const recs = targets.map((stu, i) => ({
        id: `FEE_${this.session}_${Date.now()}_${i}_${stu.uid}`,
        session: this.session, receiptNo: nums[i], batchId,
        uid: stu.uid, nameBn: stu.nameBn, nameEn: stu.nameEn, cls: stu.cls, group: stu.group, roll: stu.roll,
        month: ctx.month, monthLabel: ctx.monthLabel, date: ctx.dateISO,
        items: ctx.items.map(x => ({ ...x })), total: ctx.gross, discount: ctx.discount, net: ctx.net,
        paid: ctx.paid, due: ctx.due, method: ctx.method, receivedBy: ctx.receivedBy, note: ctx.note,
        createdAt: new Date().toISOString()
      }));
      await this.db.bulkPut('fees', recs);
      this.fees.push(...recs);

      if (doPrint) {
        const entries = [];
        recs.forEach(r => {
          for (let c = 0; c < ctx.copies; c++) {
            entries.push(this._feeEntryFromRec(r, ctx.copies === 1 ? 'শিক্ষার্থী কপি' : (c % 2 === 0 ? 'অফিস কপি' : 'শিক্ষার্থী কপি'), null));
          }
        });
        this.printHTML(this.buildReceiptSheets(entries, ctx), ctx.orient === 'landscape');
      }
      const noEl = document.getElementById('fee-no');
      if (noEl) { noEl.dataset.auto = '1'; noEl.value = this.nextReceiptNo(); }
      const paidEl = document.getElementById('fee-paid'); if (paidEl) paidEl.value = '';
      if (ctx.mode === 'multi') this.feeSel.clear();
      this.renderFeeMultiList();
      this.renderCertificatePreview();
      const total = recs.reduce((a, r) => a + r.paid, 0);
      this.toast(`✔ ${this.bnNum(recs.length)} জনের রশিদ সংরক্ষিত — মোট আদায় ৳${total.toLocaleString('en-IN')} (${recs[0].receiptNo}${recs.length > 1 ? ' – ' + recs[recs.length - 1].receiptNo : ''})`);
    } catch (err) {
      console.error(err);
      this.toast('সংরক্ষণ ব্যর্থ হয়েছে! আবার চেষ্টা করুন।', 'error');
    } finally {
      this._feeBusy = false;
    }
  },

  /* সংরক্ষণ ছাড়া শুধু প্রিন্ট — রশিদে "খসড়া" সিল পড়ে, তাই হিসাবের বাইরে চলে যাওয়া রশিদ চেনা যায় */
  printFeeDraft() {
    const ctx = this.getFeeContext();
    const targets = this.getFeeTargets();
    if (!targets.length) return this.toast('প্রথমে শিক্ষার্থী নির্বাচন করুন!', 'error');
    if (!ctx.items.length) return this.toast('কমপক্ষে একটি খাতে টাকার পরিমাণ দিন!', 'error');
    this.printHTML(this.buildReceiptSheets(this._feeEntries(targets, ctx, 'DRAFT'), ctx), ctx.orient === 'landscape');
  },

  reprintFeeRecord(id) {
    const f = this.fees.find(x => x.id === id);
    if (!f) return;
    if (f.voided) return this.toast('বাতিল রশিদ প্রিন্ট করা যায় না।', 'warn');
    const ctx = this.getFeeContext();
    const entries = [this._feeEntryFromRec(f, 'শিক্ষার্থী কপি', 'DUP')];
    this.printHTML(this.buildReceiptSheets(entries, { ...ctx, layout: [1, 2].slice(0, 2), orient: 'portrait', baseFs: 12 }), false);
  },

  /* ---------- পেমেন্ট রেকর্ড (লেজার) ---------- */
  openFeeLedger(prefillUid) {
    const m = document.getElementById('fee-ledger-modal');
    if (!m) return;
    m.classList.remove('hidden');
    m.classList.add('flex');
    const srch = document.getElementById('fl-search');
    if (srch) srch.value = prefillUid || '';
    const cl = document.getElementById('fl-class');
    if (cl && prefillUid) cl.value = 'ALL';
    this.renderFeeLedger();
  },
  openStudentFeeLedger() {
    this.openFeeLedger(document.getElementById('cert-student')?.value || '');
  },
  closeFeeLedger() {
    const m = document.getElementById('fee-ledger-modal');
    if (!m) return;
    m.classList.add('hidden');
    m.classList.remove('flex');
  },
  ledgerToday() {
    const t = this.todayStr();
    document.getElementById('fl-from').value = t;
    document.getElementById('fl-to').value = t;
    this.renderFeeLedger();
  },
  ledgerClearDates() {
    document.getElementById('fl-from').value = '';
    document.getElementById('fl-to').value = '';
    this.renderFeeLedger();
  },
  getLedgerFiltered() {
    const v = (id, d) => document.getElementById(id)?.value || d;
    const cls = v('fl-class', 'ALL'), month = v('fl-month', 'ALL'), status = v('fl-status', 'ALL');
    const from = v('fl-from', ''), to = v('fl-to', '');
    const q = v('fl-search', '').trim().toLowerCase();
    return this.fees
      .filter(f => f.session === this.session)
      .filter(f => cls === 'ALL' || f.cls === cls)
      .filter(f => month === 'ALL' || String(f.month) === month)
      .filter(f => !from || String(f.date || '') >= from)
      .filter(f => !to || String(f.date || '') <= to)
      .filter(f => status === 'ALL' || (status === 'VOID' ? f.voided : status === 'DUE' ? (!f.voided && this._feeDue(f) > 0) : (!f.voided && this._feeDue(f) === 0)))
      .filter(f => !q || [f.uid, f.nameBn, f.nameEn, f.receiptNo].some(x => String(x || '').toLowerCase().includes(q)))
      .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')) || String(b.receiptNo).localeCompare(String(a.receiptNo)));
  },
  renderFeeLedger() {
    const body = document.getElementById('fl-body');
    if (!body) return;
    const view = document.getElementById('fl-view')?.value || 'list';
    const fmt = (n) => Number(n).toLocaleString('en-IN');
    const list = this.getLedgerFiltered();
    const live = list.filter(f => !f.voided);
    const paid = live.reduce((a, f) => a + this._feePaid(f), 0);
    const due = live.reduce((a, f) => a + this._feeDue(f), 0);
    const disc = live.reduce((a, f) => a + this._feeDisc(f), 0);
    const uniq = new Set(live.map(f => f.uid)).size;
    const byMethod = {};
    live.forEach(f => { const m = f.method || 'উল্লেখ নেই'; byMethod[m] = (byMethod[m] || 0) + this._feePaid(f); });
    document.getElementById('fl-summary').innerHTML = [
      ['মোট রশিদ', this.bnNum(live.length) + (list.length - live.length ? ` (বাতিল ${this.bnNum(list.length - live.length)})` : ''), 'text-blue-700'],
      ['মোট আদায়', '৳ ' + fmt(paid), 'text-emerald-600'],
      ['মোট বকেয়া', '৳ ' + fmt(due), 'text-rose-600'],
      ['মোট ছাড়', '৳ ' + fmt(disc), 'text-amber-600'],
      ['টাকা দিয়েছে (জন)', this.bnNum(uniq), 'text-indigo-600']
    ].map(k => `<div class="modern-card p-3"><div class="text-xs text-slate-500">${k[0]}</div><div class="text-lg font-extrabold ${k[2]}">${k[1]}</div></div>`).join('')
      + `<div class="col-span-2 md:col-span-5 text-[11px] text-slate-500 px-1">মাধ্যম অনুযায়ী: ${Object.keys(byMethod).length ? Object.entries(byMethod).map(([m, v]) => `<b>${this.esc(m)}</b> ৳${fmt(v)}`).join(' • ') : '—'}</div>`;

    if (view === 'matrix') {
      const cls = document.getElementById('fl-class')?.value || 'ALL';
      const q = (document.getElementById('fl-search')?.value || '').trim().toLowerCase();
      const roster = this.students
        .filter(s => s.session === this.session)
        .filter(s => cls === 'ALL' || s.cls === cls)
        .filter(s => !q || [s.uid, s.nameBn, s.nameEn].some(x => String(x || '').toLowerCase().includes(q)))
        .sort((a, b) => Number(a.cls) - Number(b.cls) || String(a.group).localeCompare(String(b.group)) || a.roll - b.roll);
      const sums = new Map(), dues = new Map();
      this.fees.filter(f => f.session === this.session && !f.voided).forEach(f => {
        const k = f.uid + '|' + f.month;
        sums.set(k, (sums.get(k) || 0) + this._feePaid(f));
        dues.set(k, (dues.get(k) || 0) + this._feeDue(f));
      });
      const monthTotals = Array(12).fill(0);
      const rowsHtml = roster.map((s, i) => {
        let rowTotal = 0;
        const cells = this.MONTHS_BN.map((_, mi) => {
          const k = s.uid + '|' + (mi + 1);
          const v = sums.get(k) || 0, d = dues.get(k) || 0;
          rowTotal += v; monthTotals[mi] += v;
          if (d) return `<td class="text-right font-mono font-bold bg-amber-50 text-amber-800" title="বকেয়া ৳${d}">${fmt(v)}*</td>`;
          return v ? `<td class="text-right font-mono font-bold bg-emerald-50 text-emerald-800">${fmt(v)}</td>` : `<td class="text-center text-slate-300">—</td>`;
        }).join('');
        return `<tr><td class="text-center">${i + 1}</td><td class="text-center font-bold">${s.roll}</td><td class="font-mono">${s.uid}</td><td class="font-semibold whitespace-nowrap">${this.esc(s.nameBn)}</td><td class="whitespace-nowrap">${CLASS_LABELS_BN[s.cls]}</td>${cells}<td class="text-right font-mono font-extrabold text-blue-800">${fmt(rowTotal)}</td></tr>`;
      }).join('');
      body.innerHTML = `
        <table id="fl-table" class="w-full text-xs border-collapse formal-table">
          <thead><tr><th>#</th><th>রোল</th><th>আইডি</th><th>নাম</th><th>শ্রেণী</th>${this.MONTHS_BN.map(m => `<th>${m.slice(0, 4)}</th>`).join('')}<th>মোট ৳</th></tr></thead>
          <tbody>${rowsHtml || `<tr><td colspan="18" class="text-center text-slate-400 py-8">কোনো শিক্ষার্থী নেই</td></tr>`}</tbody>
          <tfoot><tr class="font-extrabold bg-blue-50"><td colspan="5" class="text-right">মাস অনুযায়ী মোট আদায়:</td>${monthTotals.map(v => `<td class="text-right font-mono">${v ? fmt(v) : '—'}</td>`).join('')}<td class="text-right font-mono">${fmt(monthTotals.reduce((a, b) => a + b, 0))}</td></tr></tfoot>
        </table>
        <div class="text-[11px] text-slate-500 p-2">* চিহ্নিত ঘরে বকেয়া আছে (ঘরের উপর মাউস রাখলে পরিমাণ দেখা যাবে)। বাতিল রশিদ হিসাবে ধরা হয়নি।</div>`;
      return;
    }

    const rowsHtml = list.map((f, i) => {
      const v = !!f.voided;
      const fd = this._feeDue(f);
      return `
      <tr class="${v ? 'opacity-50 line-through' : ''}">
        <td class="text-center">${i + 1}</td>
        <td class="whitespace-nowrap">${new Date(f.date + 'T00:00:00').toLocaleDateString('bn-BD')}</td>
        <td class="font-mono font-bold">${this.esc(f.receiptNo)}</td>
        <td class="font-mono">${f.uid}</td>
        <td class="font-semibold whitespace-nowrap">${this.esc(f.nameBn)}</td>
        <td class="whitespace-nowrap">${CLASS_LABELS_BN[f.cls]} • রোল ${f.roll}</td>
        <td class="font-bold">${this.MONTHS_BN[f.month - 1]}</td>
        <td>${(f.items || []).map(x => `${this.esc(x.head)}${x.desc ? ' (' + this.esc(x.desc) + ')' : ''}: ${fmt(x.amount)}`).join('; ')}</td>
        <td class="text-right font-mono">${fmt(this._feeGross(f))}</td>
        <td class="text-right font-mono text-amber-700">${this._feeDisc(f) ? fmt(this._feeDisc(f)) : '—'}</td>
        <td class="text-right font-mono font-extrabold text-emerald-700">${fmt(v ? 0 : this._feePaid(f))}</td>
        <td class="text-right font-mono font-bold ${fd ? 'text-rose-600' : 'text-slate-400'}">${fd ? fmt(fd) : '—'}</td>
        <td class="whitespace-nowrap">${this.esc(f.method || '—')}${f.receivedBy ? '<br><span class="text-[10px] text-slate-500">' + this.esc(f.receivedBy) + '</span>' : ''}</td>
        <td class="text-center no-print whitespace-nowrap">
          ${v ? `<span class="text-rose-600 font-bold no-underline" title="${this.esc(f.voidReason || '')}">বাতিল</span>`
            : `<button onclick="App.reprintFeeRecord('${f.id}')" class="text-blue-700 font-bold hover:underline">🖨 প্রিন্ট</button> <button onclick="App.voidFeeRecord('${f.id}')" class="text-rose-600 font-bold hover:underline">বাতিল</button>`}
        </td>
      </tr>`;
    }).join('');
    body.innerHTML = `
      <table id="fl-table" class="w-full text-xs border-collapse formal-table">
        <thead><tr><th>#</th><th>তারিখ</th><th>রশিদ নং</th><th>আইডি</th><th>নাম</th><th>শ্রেণী</th><th>মাস</th><th>খাত ও বিবরণ</th><th>মোট ফি</th><th>ছাড়</th><th>জমা ৳</th><th>বকেয়া</th><th>মাধ্যম</th><th class="no-print">অ্যাকশন</th></tr></thead>
        <tbody>${rowsHtml || `<tr><td colspan="14" class="text-center text-slate-400 py-8">কোনো পেমেন্ট রেকর্ড নেই — রশিদ তৈরি করে "সংরক্ষণ" চাপুন</td></tr>`}</tbody>
        <tfoot><tr class="font-extrabold bg-blue-50"><td colspan="8" class="text-right">সর্বমোট (বাতিল বাদে):</td><td class="text-right font-mono">${fmt(live.reduce((a, f) => a + this._feeGross(f), 0))}</td><td class="text-right font-mono">${fmt(disc)}</td><td class="text-right font-mono">${fmt(paid)}</td><td class="text-right font-mono">${fmt(due)}</td><td colspan="2" class="no-print"></td></tr></tfoot>
      </table>`;
  },

  /* রেকর্ড মুছে না ফেলে "বাতিল" চিহ্ন দেওয়া হয় — ফলে হিসাবের স্বচ্ছতা থাকে, কারণ লেখা থাকে */
  async voidFeeRecord(id) {
    const f = this.fees.find(x => x.id === id);
    if (!f || f.voided) return;
    if (!(await this.checkAdminPin())) return;
    const reason = ((await this.promptBox(`রশিদ ${f.receiptNo} (${f.nameBn}) বাতিলের কারণ লিখুন (আবশ্যক):`, '', { title: 'রশিদ বাতিল', icon: '🧾', danger: true, confirmText: 'বাতিল করুন', cancelText: 'ফিরে যান' })) || '').trim();
    if (!reason) return this.toast('কারণ ছাড়া রশিদ বাতিল করা যাবে না।', 'warn');
    f.voided = true; f.voidReason = reason; f.voidAt = new Date().toISOString();
    await this.db.put('fees', f);
    this.renderFeeLedger();
    if (this.currentCertType === 'receipt') this.renderFeeMultiList();
    this.toast(`রশিদ ${f.receiptNo} বাতিল করা হয়েছে (রেকর্ড সংরক্ষিত আছে)।`, 'warn');
  },

  exportFeeLedgerExcel() {
    const view = document.getElementById('fl-view')?.value || 'list';
    let rows;
    if (view === 'matrix') {
      const sums = new Map();
      this.fees.filter(f => f.session === this.session && !f.voided).forEach(f => {
        const k = f.uid + '|' + f.month;
        sums.set(k, (sums.get(k) || 0) + this._feePaid(f));
      });
      const cls = document.getElementById('fl-class')?.value || 'ALL';
      rows = this.students.filter(s => s.session === this.session && (cls === 'ALL' || s.cls === cls))
        .sort((a, b) => Number(a.cls) - Number(b.cls) || a.roll - b.roll)
        .map(s => {
          const r = { Class: s.cls, Group: s.group, Roll: s.roll, UID: s.uid, Name: s.nameBn };
          let t = 0;
          this.MONTHS_BN.forEach((m, i) => { const v = sums.get(s.uid + '|' + (i + 1)) || 0; r[m] = v; t += v; });
          r.Total = t;
          return r;
        });
    } else {
      rows = this.getLedgerFiltered().map(f => ({
        Date: f.date, ReceiptNo: f.receiptNo, UID: f.uid, Name: f.nameBn, Class: f.cls, Group: f.group, Roll: f.roll,
        Month: this.MONTHS_BN[f.month - 1],
        Items: (f.items || []).map(x => `${x.head}${x.desc ? ' (' + x.desc + ')' : ''}: ${x.amount}`).join('; '),
        Gross: this._feeGross(f), Discount: this._feeDisc(f), Paid: this._feePaid(f), Due: this._feeDue(f),
        Method: f.method || '', ReceivedBy: f.receivedBy || '', Note: f.note || '',
        Status: f.voided ? 'VOID: ' + (f.voidReason || '') : 'OK'
      }));
    }
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, view === 'matrix' ? 'Fee_Monthwise' : 'Fee_Payments');
    XLSX.writeFile(wb, `Fee_${view === 'matrix' ? 'Monthwise' : 'Payments'}_${this.session}.xlsx`);
  },
  printFeeLedger() {
    const view = document.getElementById('fl-view')?.value || 'list';
    const tbl = document.getElementById('fl-table');
    if (!tbl) return;
    const header = this.buildPrintSchoolHeader(`বেতন / ফি পেমেন্ট রেকর্ড — ${view === 'matrix' ? 'মাস অনুযায়ী ছক' : 'রশিদ তালিকা'} (${this.session})`);
    const clone = tbl.cloneNode(true);
    clone.querySelectorAll('.no-print').forEach(el => el.remove());
    this.printHTML(`<div style="padding:2mm">${header}${clone.outerHTML}</div>`, true);
  },

  initExtras() {
    window.addEventListener('resize', () => {
      document.querySelectorAll('.preview-zoom').forEach(el => this.fitPreview(el, el.dataset.landscape === '1'));
    });
    this.ensureCoreLibs();
  }
});

/* ==================== MODULE 11 (সরানো হয়েছে): পরীক্ষার QR হাজিরা বাদ। এখানে শুধু QR/গেটের ভাগ করা হেল্পার (todayStr, nowTimeStr, beep, ensureJsQR, parseQrUid, _toSec) আছে — গেট হাজিরা (নতুন মডিউল) এগুলো ব্যবহার করে। `qrattendance` স্টোরের পুরোনো ডাটা ব্যাকআপে ও সিঙ্কে অক্ষুণ্ণ থাকে। ==================== */
Object.assign(App, {
  qrAtt: [], _qrStream: null, _qrRaf: 0, _qrFacing: 'environment', _qrLastText: '', _qrLastAt: 0, _qrBusy: false,
  _qrDet: null, _qrDetBusy: false, _qbSel: new Set(),

  todayStr() { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; },
  nowTimeStr() { const d = new Date(); return [d.getHours(), d.getMinutes(), d.getSeconds()].map(n => String(n).padStart(2, '0')).join(':'); },

  beep(ok = true) {
    try {
      const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
      this._ac = this._ac || new C();
      const o = this._ac.createOscillator(), g = this._ac.createGain();
      o.frequency.value = ok ? 880 : 300; o.type = 'sine'; g.gain.value = 0.15;
      o.connect(g); g.connect(this._ac.destination); o.start(); o.stop(this._ac.currentTime + (ok ? 0.12 : 0.3));
      if (navigator.vibrate) navigator.vibrate(ok ? 60 : [80, 60, 80]);
    } catch (e) {}
  },

  /* ---------- লাইব্রেরি লোডার: একটি CDN ব্যর্থ হলে পরের CDN / লোকাল ফাইল চেষ্টা করে ---------- */
  _loadScript(url) {
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = url; s.async = true;
      s.onload = () => resolve(url);
      s.onerror = () => { s.remove(); reject(new Error('load failed: ' + url)); };
      document.head.appendChild(s);
    });
  },

  async ensureLib(globalName, urls) {
    if (typeof window[globalName] !== 'undefined') return true;
    for (const u of urls) {
      try { await this._loadScript(u); } catch (e) { continue; }
      if (typeof window[globalName] !== 'undefined') return true;
    }
    return false;
  },

  ensureJsQR() {
    return this.ensureLib('jsQR', [
      'https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js',
      'https://unpkg.com/jsqr@1.4.0/dist/jsQR.js',
      'https://cdnjs.cloudflare.com/ajax/libs/jsQR/1.4.0/jsQR.min.js',
      'https://cdnjs.cloudflare.com/ajax/libs/jsQR/1.4.0/jsQR.js',
      'jsQR.js', 'lib/jsQR.js'
    ]);
  },

  async ensureCoreLibs() {
    let changed = false;
    const need = [
      ['QRCode', ['https://cdn.jsdelivr.net/npm/qrcodejs@1.0.0/qrcode.min.js', 'https://unpkg.com/qrcodejs@1.0.0/qrcode.min.js', 'qrcode.min.js']],
      ['JsBarcode', ['https://cdnjs.cloudflare.com/ajax/libs/jsbarcode/3.11.6/JsBarcode.all.min.js', 'https://unpkg.com/jsbarcode@3.11.6/dist/JsBarcode.all.min.js', 'JsBarcode.all.min.js']],
      ['XLSX', ['https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js', 'https://unpkg.com/xlsx@0.18.5/dist/xlsx.full.min.js', 'xlsx.full.min.js']]
    ];
    for (const [g, urls] of need) {
      if (typeof window[g] !== 'undefined') continue;
      if (await this.ensureLib(g, urls)) changed = true;
    }
    if (changed) this.syncAllUI();
  },

  /* ---------- ক্যামেরা স্ক্যান ---------- */





  parseQrUid(text) {
    const t = String(text || '').trim();
    let m = /ID:([^|\s]+)/i.exec(t); if (m) return m[1];
    const parts = t.split('|').map(x => x.trim());
    const hit = parts.find(p => this.students.some(s => s.uid === p));
    return hit || t;
  },

  /* ---------- হাজিরা রেকর্ডিং (আসা/যাওয়ার লগসহ) ---------- */

  _toSec(t) { const p = String(t || '0:0:0').split(':').map(Number); return (p[0] || 0) * 3600 + (p[1] || 0) * 60 + (p[2] || 0); },



  /** একজনের স্ক্যান/ম্যানুয়াল এন্ট্রি: প্রথমবার = IN, পরেরবার = OUT, তার পরেরবার = আবার IN ... */




  /* ---------- দৈনিক ডেটা ও রিপোর্ট ---------- */


  /* ---------- ক্লাস লিস্ট থেকে টিক-মার্ক করে একসাথে অনেকের হাজিরা ---------- */










});

/* ==================== MODULE 11 (সংযোজন): সংরক্ষিত দৈনিক হাজিরা — তারিখ অনুযায়ী যেকোনো সময় দেখা ==================== */
Object.assign(App, {
  /** পুরোনো তারিখ দেখার সময় নতুন স্ক্যানও ওই তারিখেই সেভ হয় — তাই সতর্কবার্তা */








});

/* ---- Excel (SheetJS) লাইব্রেরি লোড না থাকলে ক্র্যাশ না করে লোড করার চেষ্টা / বার্তা ---- */
['downloadStudentTemplate', 'importStudentsExcel', 'exportStudentsExcel', 'exportAttendanceExcel', 'importAttendanceExcel',
 'exportMarksExcel', 'importMarksExcel', 'exportAgeListExcel', 'exportFeeLedgerExcel', 'exportQrAttendanceExcel', 'exportQrHistoryExcel'].forEach(name => {
  const orig = App[name];
  if (typeof orig !== 'function') return;
  App[name] = async function (...args) {
    if (typeof XLSX === 'undefined') {
      this.toast('Excel লাইব্রেরি লোড হচ্ছে… একটু অপেক্ষা করুন', 'warn');
      try { await this.ensureCoreLibs(); } catch (e) { /* ignore */ }
      if (typeof XLSX === 'undefined') {
        this.toast('Excel লাইব্রেরি (SheetJS) লোড হয়নি — ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।', 'error');
        return;
      }
    }
    return orig.apply(this, args);
  };
});

// মোবাইলে সাইডবার ডিফল্ট বন্ধ + ট্যাব বদলালে অটো বন্ধ
(function () {
  const orig = App.switchTab;
  App.switchTab = function (t) { orig.call(App, t); if (window.innerWidth < 1024) document.body.classList.add('sidebar-collapsed'); };
})();

/* ==================== MODULE 12: ভূমিকা, অনুমতি ও পরিবর্তন লগ (ধাপ ১) ====================
 * - ভূমিকা/অনুমতি `users` স্টোরে (key = Gmail), লগ `auditlog` স্টোরে; দুটোই Drive-এ সিঙ্ক হয়।
 * - বিদ্যমান ফাংশনের কোড বদলানো হয়নি: নিচে সেগুলোকে বাইরে থেকে মুড়ে (wrap) অনুমতি যাচাই বসানো হয়েছে।
 * - নিয়ন্ত্রণ দুই স্তরে: (১) মেথড-স্তর (App.saveBulkMarks ইত্যাদি) ও (২) App.db ইনস্ট্যান্স-স্তর
 *   (শিক্ষকের নিয়োগের বাইরে নম্বর/হাজিরা লেখা, users/auditlog লেখা আটকানো)।
 *   সিঙ্ক ইঞ্জিন মূল (RAW) মেথড দিয়ে লেখে, তাই ইনস্ট্যান্স-স্তর সিঙ্ককে আটকায় না।
 * - এটি অ্যাপ-স্তরের নিয়ন্ত্রণ। সবাই Drive ফোল্ডারে editor, তাই প্রযুক্তি জানা কেউ Drive থেকে সরাসরি ডাটা দেখতে বা বদলাতে পারে।
 */
(function () {
  'use strict';

  /* ---------- স্থির তথ্য ---------- */
  const MODS = [
    { id: 'dashboard', name: 'ড্যাশবোর্ড' },
    { id: 'students', name: 'শিক্ষার্থী', edit: true },
    { id: 'idcards', name: 'আইডি কার্ড' },
    { id: 'attendance', name: 'হাজিরা', edit: true },
    { id: 'admitseat', name: 'প্রবেশপত্র / সিট' },
    { id: 'subjects', name: 'নম্বর ও বিষয়', edit: true },
    { id: 'results', name: 'ফলাফল' },
    { id: 'promotion', name: 'প্রমোশন', edit: true },
    { id: 'agecalc', name: 'বয়স হিসাব', edit: true },
    { id: 'certificates', name: 'সনদ / টিসি' },
    { id: 'fees', name: 'ফি রসিদ (সনদ ট্যাবের ভেতরে)', edit: true },
    { id: 'gate', name: 'গেট হাজিরা (স্কুলে প্রবেশ/বের)', edit: true }
  ];
  const TAB_IDS = MODS.filter(m => m.id !== 'fees').map(m => m.id);
  const GLOBAL_PERMS = [
    { k: 'print', n: 'প্রিন্ট' },
    { k: 'backup', n: 'ব্যাকআপ (ডাউনলোড)' },
    { k: 'restore', n: 'রিস্টোর' },
    { k: 'settings', n: 'সেটিংস (প্রতিষ্ঠান প্রোফাইল, শিক্ষাবর্ষ, পিন)' },
    { k: 'delete', n: 'মুছে ফেলা' },
    { k: 'subjectConfig', n: 'বিষয় কনফিগ ও পাস-রুল ব্লক' }
  ];
  const ALL_KEYS = [];
  MODS.forEach(m => { ALL_KEYS.push('view:' + m.id); if (m.edit) ALL_KEYS.push('edit:' + m.id); });
  GLOBAL_PERMS.forEach(g => ALL_KEYS.push(g.k));

  const ROLE_NAMES = {
    admin: 'অ্যাডমিন',
    classteacher: 'শ্রেণী শিক্ষক',
    subjectteacher: 'বিষয় শিক্ষক',
    viewer: 'দর্শক (শুধু দেখা)',
    gateman: 'গেটম্যান',
    pending: 'অপেক্ষমান (ভূমিকা নেই)'
  };
  const ROLE_DEFAULTS = {
    classteacher: ['view:dashboard', 'view:attendance', 'edit:attendance', 'view:subjects', 'edit:subjects', 'print'],
    subjectteacher: ['view:dashboard', 'view:subjects', 'edit:subjects', 'print'],
    viewer: MODS.map(m => 'view:' + m.id),                 // সব মডিউল শুধু দেখা — সম্পাদনা/প্রিন্ট/ব্যাকআপ নয় (অ্যাডমিন টিক দিয়ে বাড়াতে পারেন)
    gateman: ['view:gate', 'edit:gate'],
    pending: []
  };
  // সরাসরি (কনসোল থেকে) DB-তে লিখলে কোন স্টোরের জন্য কোন সম্পাদনার অনুমতি লাগে
  const STORE_EDIT_KEYS = {
    students: ['edit:students', 'edit:promotion', 'edit:agecalc'],
    marks: ['edit:subjects'],
    subjects: ['subjectConfig', 'edit:subjects'],
    attendance: ['edit:attendance'],
    fees: ['edit:fees'],
    qrattendance: [],                                  // পুরোনো (সরানো মডিউলের) স্টোর — শুধু অ্যাডমিন/রিস্টোর
    gatelog: ['edit:gate']
  };
  const STORE_LABELS = { students: 'শিক্ষার্থী', marks: 'নম্বর', attendance: 'হাজিরা', subjects: 'বিষয়', fees: 'ফি', qrattendance: 'QR হাজিরা', gatelog: 'গেট হাজিরা', settings: 'সেটিংস', users: 'ব্যবহারকারী', auditlog: 'লগ' };
  const AUDIT_MAX = 3000;
  const AUDIT_DAYS = 90;
  const groupsFor = (cls) => ['6', '7', '8'].includes(String(cls)) ? ['General'] : ['Science', 'Humanities', 'Business Studies'];
  const byId = (id) => document.getElementById(id);
  const normPlain = (e) => String(e || '').trim().toLowerCase();
  const norm = (e) => (App.authInfo && typeof App.authInfo.norm === 'function') ? App.authInfo.norm(e) : normPlain(e);
  const denied = (msg) => { const e = new Error(msg || 'এই কাজের অনুমতি আপনার নেই।'); e.__roleDenied = true; return e; };

  Object.assign(App, {
    users: [],
    authInfo: null,
    _rolesReady: false,
    _gateOff: false,
    _auditCtx: null,
    _auditWriting: false,
    _denyLogAt: {},
    ROLE_NAMES,

    /* ==================== ভূমিকা ও অনুমতির হিসাব ==================== */
    isOwner(email) {
      return !!(this.authInfo && this.authInfo.owner && norm(email) === norm(this.authInfo.owner));
    },
    _meRec() {
      if (!this.authInfo) return null;
      const me = norm(this.authInfo.email);
      return (this.users || []).find(u => u && !String(u.email).startsWith('__') && norm(u.email) === me) || null;
    },
    _hasMeta() { return (this.users || []).some(u => u && u.email === '__meta__'); },
    /** admin | classteacher | subjectteacher | gateman | pending */
    currentRole() {
      if (!this.authInfo) return 'admin';                                  // সিকিউর-লগইন ছাড়া (লোকাল ডেভ): কিছু আটকায় না
      if (this.isOwner(this.authInfo.email)) return 'admin';              // মালিক সবসময় অ্যাডমিন (১.৬)
      const rec = this._meRec();
      if (rec && ROLE_NAMES[rec.role]) return rec.role;
      return this._hasMeta() ? 'pending' : 'admin';                       // মালিক সেটআপ করার আগে সবাই ডিফল্টে অ্যাডমিন (১.৭)
    },
    isAdmin() { return this.currentRole() === 'admin'; },
    _roleDefault(role, key) {
      if (role === 'admin') return true;
      return (ROLE_DEFAULTS[role] || []).includes(key);
    },
    /** can('edit:marks') বা can(['edit:students','delete']) — সব কটি লাগবে */
    can(keys) {
      if (Array.isArray(keys)) return keys.every(k => this.can(k));
      if (!this.authInfo) return true;
      if (this.isOwner(this.authInfo.email)) return true;
      const rec = this._meRec();
      const ov = rec && rec.perms ? rec.perms[keys] : undefined;
      if (typeof ov === 'boolean') return ov;
      return this._roleDefault(this.currentRole(), keys);
    },
    _isScoped() {
      if (!this.authInfo || this.isOwner(this.authInfo.email)) return false;
      const r = this.currentRole();
      return r === 'classteacher' || r === 'subjectteacher';
    },
    _myAssign() {
      const r = this._meRec();
      return {
        subjects: r && Array.isArray(r.subjects) ? r.subjects : [],
        classTeacher: r && r.classTeacher && r.classTeacher.cls ? r.classTeacher : null
      };
    },
    _studentOf(uid) {
      const list = this.students || [];
      return list.find(s => s.uid === uid && s.session === this.session) || list.find(s => s.uid === uid) || null;
    },
    _markScopeOk(uid, subCode) {
      if (!this._isScoped()) return true;
      const st = this._studentOf(uid);
      if (!st) return false;
      return this._myAssign().subjects.some(a => String(a.cls) === String(st.cls) && a.grp === st.group && String(a.code) === String(subCode));
    },
    _markScopeOkClsGrp(cls, grp, subCode) {
      if (!this._isScoped()) return true;
      return this._myAssign().subjects.some(a => String(a.cls) === String(cls) && a.grp === grp && String(a.code) === String(subCode));
    },
    _attScopeOk(cls, grp) {
      if (!this._isScoped()) return true;
      const ct = this._myAssign().classTeacher;
      return !!(ct && String(ct.cls) === String(cls) && ct.grp === grp);
    },
    _tabAllowed(tab) {
      if (!this.authInfo) return true;
      if (tab === 'users') return this.isAdmin();
      if (TAB_IDS.includes(tab)) return this.can('view:' + tab);
      return true;
    },
    _firstAllowedTab() {
      return TAB_IDS.find(t => this._tabAllowed(t)) || null;
    },

    /* ==================== পরিবর্তনের লগ ==================== */
    async logAudit(module, action, detail) {
      if (!this.authInfo) return;
      try {
        const t = Date.now();
        const rec = {
          id: `${t.toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
          t,
          email: norm(this.authInfo.email),
          role: this.currentRole(),
          module: String(module || ''),
          action: String(action || ''),
          detail: String(detail || '').slice(0, 240)
        };
        this._auditWriting = true;
        try { await this.db.put('auditlog', rec); } finally { this._auditWriting = false; }
      } catch (e) { console.warn('audit log', e); }
    },
    _logFromCtx(ctx, store, op, arg) {
      const label = STORE_LABELS[store] || store;
      const cnt = Array.isArray(arg) ? arg.length : 1;
      const verb = op === 'delete' ? 'মোছা হয়েছে' : op === 'clear' ? 'সব মোছা হয়েছে' : 'সংরক্ষিত';
      const num = op === 'clear' ? '' : `${cnt}টি রেকর্ড `;
      this.logAudit(ctx.module, ctx.action, `${ctx.extra ? ctx.extra + ' — ' : ''}${label}: ${num}${verb}`);
    },
    async pruneAuditLog() {
      if (!this.isAdmin()) return;
      try {
        const all = await this.db.getAll('auditlog');
        const cutoff = Date.now() - AUDIT_DAYS * 864e5;
        all.sort((a, b) => b.t - a.t);
        const drop = all.filter((r, i) => i >= AUDIT_MAX || r.t < cutoff);
        if (!drop.length) return;
        this._auditWriting = true;
        try { for (const r of drop) await this.db.delete('auditlog', r.id); } finally { this._auditWriting = false; }
      } catch (e) { console.warn('audit prune', e); }
    },

    /* ==================== ডাটাবেস-স্তরের গেট (App.db ইনস্ট্যান্সে বসে) ==================== */
    _dbGate(store, op, arg) {
      if (this._gateOff || !this._rolesReady || !this.authInfo) return;
      if (this.isOwner(this.authInfo.email)) return;
      const ctx = this._auditCtx;
      const role = this.currentRole();
      if (store === 'users') {
        if (!this.isAdmin()) throw denied('ব্যবহারকারী ও অনুমতি শুধু অ্যাডমিন বদলাতে পারেন।');
        return;
      }
      if (store === 'auditlog') {
        if (this._auditWriting || (ctx && ctx.method === 'importFullBackup' && this.isAdmin())) return;
        throw denied('পরিবর্তন লগ সরাসরি বদলানো যায় না।');
      }
      if (store === 'gatelog') {                                             // ধাপ ২: গেটের সময়/নিয়মের রেকর্ড ('__config__') শুধু settings (বা রিস্টোর) অনুমতিতে
        const ids = op === 'bulkPut' ? (arg || []).map(x => x && x.id) : op === 'delete' ? [arg] : [arg && arg.id];
        if (op === 'clear' || ids.includes('__config__')) {
          if (!(this.can('settings') || this.can('restore'))) throw denied('গেটের সময় ও নিয়ম শুধু অ্যাডমিন বদলাতে পারেন।');
        }
      }
      if ((store === 'marks' || store === 'attendance') && typeof this._lockCheck === 'function' && !this.isAdmin()) {   // ধাপ ১.৯: নম্বর/হাজিরা লক
        const lm = this._lockCheck(store, op, arg);
        if (lm) throw denied(lm);
      }
      if (store === 'settings') return;                                      // শিক্ষাবর্ষ/থিম ইত্যাদি ডিভাইস-পছন্দ; প্রোফাইল বদল মেথড-স্তরে আটকানো
      if (this._isScoped()) {
        if (store === 'marks') {
          if (op === 'clear') throw denied();
          const items = op === 'bulkPut' ? (arg || []) : [arg];
          for (const it of items) {
            if (op === 'delete') {
              const p = String(it || '').split('_');
              if (p.length < 4 || !this._markScopeOk(p[p.length - 2], p[p.length - 1])) throw denied('এই বিষয়ের নম্বর বদলানোর অনুমতি আপনার নেই।');
            } else if (!it || !this._markScopeOk(it.uid, it.subCode)) {
              throw denied('আপনার নিয়োগের বাইরের শ্রেণী/বিষয়ের নম্বর সংরক্ষণ করা যাবে না।');
            }
          }
          return;
        }
        if (store === 'attendance') {
          if (op === 'clear' || op === 'delete') throw denied();
          const items = op === 'bulkPut' ? (arg || []) : [arg];
          for (const it of items) {
            if (!it || !this._attScopeOk(it.cls, it.grp)) throw denied('আপনি শুধু নিজের শ্রেণীর হাজিরা বদলাতে পারবেন।');
          }
          return;
        }
      }
      if (!ctx) {                                                               // মেথড ছাড়া সরাসরি কল (যেমন কনসোল)
        const need = STORE_EDIT_KEYS[store];
        if (need && !need.concat(['restore']).some(k => this.can(k))) throw denied();
        if (!need && role !== 'admin') throw denied();
      }
    },

    /* ==================== মেথড-গার্ড তৈরি ==================== */
    _deny(name, args, msg) {
      const a0 = args && args[0];
      try { if (a0 && typeof a0.preventDefault === 'function') a0.preventDefault(); } catch (e) { /* ignore */ }
      try { if (a0 && a0.target && a0.target.type === 'file') a0.target.value = ''; } catch (e) { /* ignore */ }
      this.toast(msg || 'এই কাজের অনুমতি আপনার নেই।', 'error');
      const now = Date.now();
      if (!this._denyLogAt[name] || now - this._denyLogAt[name] > 15000) {
        this._denyLogAt[name] = now;
        this.logAudit('অনুমতি', 'অনুমতিহীন চেষ্টা', `${name}() — আটকানো হয়েছে`);
      }
    },
    _guardMethod(name, spec) {
      const orig = this[name];
      if (typeof orig !== 'function') { (this._guardMissing = this._guardMissing || []).push(name); return; }
      const self = this;
      this[name] = function (...args) {
        const active = self._rolesReady && self.authInfo && !self.isOwner(self.authInfo.email);
        if (active) {
          if (!self.can(spec.keys)) { self._deny(name, args); return spec.sync ? undefined : Promise.resolve(); }
          if (spec.scope) {
            const msg = spec.scope.call(self, args);
            if (msg) { self._deny(name, args, msg); return spec.sync ? undefined : Promise.resolve(); }
          }
        }
        if (spec.logDirect && self.authInfo) {
          const t = MODS.find(m => m.id === self.activeTab);
          self.logAudit(spec.module, spec.action, t ? t.name : '');
        }
        const ctx = { method: name, module: spec.module, action: spec.action, log: !spec.noLog && !spec.logDirect, extra: '', keep: !!spec.file };
        try { if (spec.describe) ctx.extra = spec.describe.call(self, args) || ''; } catch (e) { /* ignore */ }
        const prev = self._auditCtx;
        ctx.prev = prev;
        self._auditCtx = ctx;
        // ফাইল পড়ে লেখা কাজ (Excel ইমপোর্ট/রিস্টোর) FileReader-এর কলব্যাকে ঘটে — তাই কনটেক্সট প্রথম ডাটা-লেখা পর্যন্ত (সর্বোচ্চ ৫ মিনিট) রাখা হয়
        const release = () => { if (self._auditCtx === ctx) self._auditCtx = prev; };
        if (ctx.keep) ctx.timer = setTimeout(release, 300000);
        let out;
        try { out = orig.apply(this, args); }
        catch (e) {
          clearTimeout(ctx.timer); release();
          if (e && e.__roleDenied) { self._deny(name, args, e.message); return undefined; }
          throw e;
        }
        if (out && typeof out.then === 'function') {
          return out
            .catch(e => { if (e && e.__roleDenied) { self._deny(name, args, e.message); return undefined; } throw e; })
            .finally(() => { if (!ctx.keep) release(); });
        }
        if (!ctx.keep) release();
        return out;
      };
    },

    /* ==================== ভূমিকা প্রয়োগ: ট্যাব/বোতাম লুকানো, দেয়াল, ড্রপডাউন সীমা ==================== */
    applyRoles() {
      if (!this.authInfo) return;
      const role = this.currentRole();
      const tg = (el, hide) => { if (el) el.classList.toggle('role-hidden', !!hide); };

      document.querySelectorAll('#main-tabs [data-tab], [data-mtab]').forEach(el => {
        tg(el, !this._tabAllowed(el.dataset.tab || el.dataset.mtab));
      });
      tg(document.querySelector('button[onclick*="exportFullBackup"]'), !this.can('backup'));
      const rsIn = document.querySelector('input[onchange*="importFullBackup"]');
      tg(rsIn && rsIn.closest('label'), !this.can('restore'));
      tg(byId('backup-badge'), !this.can('backup'));
      const sf = byId('school-settings-form');
      tg(sf && sf.closest('.modern-card'), !this.can('settings'));
      tg(byId('subtab-btn-config'), !this.can('subjectConfig'));
      tg(byId('cert-btn-receipt'), !this.can('view:fees'));

      if (!this.can('subjectConfig')) {
        const cv = byId('mark-view-config');
        if (cv && !cv.classList.contains('hidden') && typeof this.switchMarkSubTab === 'function') this.switchMarkSubTab('blank-sheet');
      }
      if (!this.can('view:fees') && this.currentCertType === 'receipt' && typeof this.switchCertSubTab === 'function') this.switchCertSubTab('testimonial');

      this._restrictSelects();

      const first = this._firstAllowedTab();
      if (!first && role !== 'admin') {
        this._showRoleWall(true);
        return;
      }
      this._showRoleWall(false);
      if (!this._tabAllowed(this.activeTab)) this.switchTab(first || 'dashboard');
    },
    _showRoleWall(on) {
      let w = byId('role-wall');
      if (!on) { if (w) w.remove(); return; }
      const role = this.currentRole();
      const msg = role === 'gateman'
        ? 'এই অ্যাকাউন্টে গেট হাজিরার অনুমতি দেওয়া নেই। অ্যাডমিনের সাথে যোগাযোগ করুন।'
        : role === 'pending'
          ? 'আপনার Gmail অ্যাকাউন্টে এখনো কোনো ভূমিকা দেওয়া হয়নি। অ্যাডমিনের অনুমোদনের জন্য অপেক্ষা করুন।'
          : 'আপনার জন্য এখন কোনো মডিউল চালু নেই। অ্যাডমিনের সাথে যোগাযোগ করুন।';
      if (!w) {
        w = document.createElement('div');
        w.id = 'role-wall';
        w.className = 'no-print';
        w.style.cssText = 'position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;padding:24px;background:var(--bg-main,#f3f6f7);color:var(--text-main,#14262e)';
        document.body.appendChild(w);
      }
      w.innerHTML = `<div style="max-width:440px;text-align:center;background:var(--card-bg,#fff);border:1px solid var(--card-border,#dde6ea);border-radius:18px;padding:28px 24px;box-shadow:0 18px 50px -20px rgba(0,0,0,.35)">
        <div style="font-size:40px">🔒</div>
        <div style="font-weight:800;font-size:17px;margin:8px 0">${this.esc(ROLE_NAMES[role] || '')}</div>
        <div style="font-size:14px;line-height:1.7">${this.esc(msg)}</div>
        <div style="font-size:12px;margin-top:12px;color:var(--text-muted,#5b707a)">${this.esc(this.authInfo ? this.authInfo.email : '')}</div>
        <div style="font-size:12px;margin-top:6px;color:var(--text-muted,#5b707a)">লগআউট করতে নিচের বাঁ দিকের ☁ বোতাম ব্যবহার করুন।</div>
      </div>`;
    },
    /** শিক্ষকের জন্য শ্রেণী/বিভাগ/বিষয়ের ড্রপডাউন নিয়োগ অনুযায়ী সীমিত করা (অন্যদের জন্য আগের অবস্থায় ফেরানো)।
     *  ভূমিকা বা নিয়োগ না বদলালে কিছুই করে না — তাই সিঙ্কের সময় ব্যবহারকারীর বাছাই করা মান রিসেট হয় না। */
    _restrictSelects() {
      const scoped = this._isScoped();
      const A = this._myAssign();
      const sig = JSON.stringify([this.currentRole(), scoped ? A : null]);
      if (this._restrictSig === sig) return;
      this._restrictSig = sig;
      const fresh = (el) => {                                   // মূল অপশন-তালিকায় ফেরা (আগের ছাঁটাই মুছে)
        if (el.dataset.origOpts === undefined) el.dataset.origOpts = el.innerHTML;
        else el.innerHTML = el.dataset.origOpts;
      };
      const attCls = byId('att-class');
      if (attCls) {
        fresh(attCls);
        if (scoped) {
          const allowed = A.classTeacher ? [String(A.classTeacher.cls)] : [];
          Array.from(attCls.options).forEach(o => { if (!allowed.includes(o.value)) o.remove(); });
          if (!attCls.options.length) attCls.innerHTML = '<option value="">— নিয়োগ নেই —</option>';
        }
        this.syncSmartGroupFilter('att-class', 'att-group', false);
      }
      const mkCls = byId('mk-class');
      if (mkCls) {
        fresh(mkCls);
        if (scoped) {
          const allowed = Array.from(new Set(A.subjects.map(a => String(a.cls))));
          Array.from(mkCls.options).forEach(o => { if (!allowed.includes(o.value)) o.remove(); });
          if (!mkCls.options.length) mkCls.innerHTML = '<option value="">— নিয়োগ নেই —</option>';
        }
        if (typeof this.onMarkClassChange === 'function') this.onMarkClassChange();
      }
    },
    _filterGroupSelect(classId, groupId) {
      const g = byId(groupId), c = byId(classId);
      if (!g || !c) return;
      const A = this._myAssign();
      let allowed = null;
      if (groupId === 'att-group') allowed = A.classTeacher && String(A.classTeacher.cls) === String(c.value) ? [A.classTeacher.grp] : [];
      else if (groupId === 'mk-group') allowed = Array.from(new Set(A.subjects.filter(a => String(a.cls) === String(c.value)).map(a => a.grp)));
      if (allowed === null) return;
      Array.from(g.options).forEach(o => { if (!allowed.includes(o.value)) o.remove(); });
      if (!g.options.length) g.innerHTML = '<option value="">— নিয়োগ নেই —</option>';
    },

    /* ==================== প্রথমবার সেটআপ (শুধু মালিক) ==================== */
    async _seedUsersIfNeeded() {
      if (this._seeding || !this.authInfo || !this.isOwner(this.authInfo.email) || this._hasMeta()) return;
      this._seeding = true;
      try {
        const have = new Set((this.users || []).map(u => norm(u.email)));
        const now = Date.now();
        const recs = [];
        (this.authInfo.allowed || []).forEach(e => {
          const n = norm(e);
          if (n && !have.has(n)) { have.add(n); recs.push({ email: n, role: 'admin', perms: {}, subjects: [], classTeacher: null, createdAt: now, updatedBy: 'system' }); }
        });
        recs.push({ email: '__meta__', seeded: true, at: now });
        await this.db.bulkPut('users', recs);
        this.users = await this.db.getAll('users');
        this.logAudit('ব্যবহারকারী', 'প্রাথমিক সেটআপ', `${recs.length - 1}টি Gmail ডিফল্টে অ্যাডমিন করা হয়েছে`);
      } finally { this._seeding = false; }
    },

    /* ==================== "ব্যবহারকারী ও অনুমতি" পেজ ==================== */
    renderUsersPage() {
      const body = byId('users-tbody');
      if (!body) return;
      if (!this.isAdmin()) { body.innerHTML = ''; return; }
      const legacy = !this._hasMeta();
      const set = new Map();
      (this.authInfo ? this.authInfo.allowed || [] : []).forEach(e => set.set(norm(e), true));
      (this.users || []).forEach(u => { if (u && !String(u.email).startsWith('__')) set.set(norm(u.email), true); });
      const rows = Array.from(set.keys()).sort((a, b) => (this.isOwner(b) - this.isOwner(a)) || a.localeCompare(b));
      const note = byId('users-legacy-note');
      if (note) note.classList.toggle('hidden', !legacy);
      body.innerHTML = rows.map(email => {
        const rec = (this.users || []).find(u => u && !String(u.email).startsWith('__') && norm(u.email) === email);
        const owner = this.isOwner(email);
        const role = owner ? 'admin' : rec ? rec.role : (legacy ? 'admin' : 'pending');
        const asg = rec && rec.classTeacher ? `শ্রেণী শিক্ষক: ${CLASS_LABELS_BN[rec.classTeacher.cls] || rec.classTeacher.cls} (${GROUP_LABELS_BN[rec.classTeacher.grp] || rec.classTeacher.grp})` : '';
        const nsub = rec && Array.isArray(rec.subjects) ? rec.subjects.length : 0;
        const nov = rec && rec.perms ? Object.keys(rec.perms).length : 0;
        const roleCls = role === 'admin' ? 'bg-emerald-100 text-emerald-800' : role === 'pending' ? 'bg-amber-100 text-amber-800' : 'bg-blue-100 text-blue-800';
        return `<tr class="border-b border-slate-200 dark:border-slate-700">
          <td class="p-3 font-mono text-xs break-all">${this.esc(email)} ${owner ? '<span class="ml-1 px-1.5 py-0.5 rounded bg-amber-200 text-amber-900 text-[10px] font-extrabold">মালিক</span>' : ''}</td>
          <td class="p-3"><span class="px-2 py-1 rounded-lg text-xs font-extrabold ${roleCls}">${this.esc(ROLE_NAMES[role] || role)}${legacy && !owner && !rec ? ' (ডিফল্ট)' : ''}</span></td>
          <td class="p-3 text-xs">${this.esc(asg)}${asg && nsub ? '<br>' : ''}${nsub ? `${nsub}টি বিষয়-নিয়োগ` : ''}${!asg && !nsub ? '<span class="opacity-60">—</span>' : ''}</td>
          <td class="p-3 text-xs">${nov ? `${nov}টি কাস্টম` : '<span class="opacity-60">ডিফল্ট</span>'}</td>
          <td class="p-3 text-right"><button type="button" class="px-3 py-1.5 rounded-lg text-xs font-extrabold bg-blue-600 text-white hover:bg-blue-700" onclick="App.openUserEditor(${this.esc(JSON.stringify(email))})">${owner ? 'দেখুন' : 'সম্পাদনা'}</button></td>
        </tr>`;
      }).join('') || '<tr><td colspan="5" class="p-4 text-center opacity-60">কোনো ব্যবহারকারী নেই</td></tr>';
      this.renderAuditLog();
    },

    _roleOptionsHtml(sel) {
      return Object.keys(ROLE_NAMES).map(r => `<option value="${r}" ${r === sel ? 'selected' : ''}>${ROLE_NAMES[r]}</option>`).join('');
    },
    openUserEditor(email) {
      if (!this.isAdmin()) return;
      const n = norm(email);
      const rec = (this.users || []).find(u => u && !String(u.email).startsWith('__') && norm(u.email) === n);
      const owner = this.isOwner(n);
      const role = owner ? 'admin' : rec ? rec.role : (this._hasMeta() ? 'pending' : 'admin');
      const eff = {};
      ALL_KEYS.forEach(k => {
        const ov = rec && rec.perms ? rec.perms[k] : undefined;
        eff[k] = owner ? true : typeof ov === 'boolean' ? ov : this._roleDefault(role, k);
      });
      this._ue = {
        email: n, owner, role, eff,
        subjects: rec && Array.isArray(rec.subjects) ? rec.subjects.map(x => ({ ...x })) : [],
        classTeacher: rec && rec.classTeacher ? { ...rec.classTeacher } : null,
        addCls: '6', addGrp: 'General', pick: new Set()
      };
      this._renderUserEditor();
    },
    closeUserEditor() { const m = byId('user-editor'); if (m) m.remove(); this._ue = null; },
    _renderUserEditor() {
      const u = this._ue;
      if (!u) return;
      let m = byId('user-editor');
      if (!m) {
        m = document.createElement('div');
        m.id = 'user-editor';
        m.className = 'no-print fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto p-3 sm:p-6';
        m.style.background = 'rgba(2,6,23,.55)';
        document.body.appendChild(m);
      }
      const dis = u.owner ? 'disabled' : '';
      const scopedRole = u.role === 'classteacher' || u.role === 'subjectteacher';
      const clsOpts = (sel) => ['6', '7', '8', '9', '10'].map(c => `<option value="${c}" ${String(sel) === c ? 'selected' : ''}>${CLASS_LABELS_BN[c]}</option>`).join('');
      const grpOpts = (cls, sel) => groupsFor(cls).map(g => `<option value="${g}" ${sel === g ? 'selected' : ''}>${GROUP_LABELS_BN[g] || g}</option>`).join('');
      let subs = [];
      try { subs = (typeof this.getSubjectsForClassGroup === 'function') ? (this.getSubjectsForClassGroup(u.addCls, u.addGrp) || []) : []; } catch (e) { subs = []; }
      const ctCls = u.classTeacher ? u.classTeacher.cls : '';
      const ctGrp = u.classTeacher ? u.classTeacher.grp : '';
      const permRows = MODS.map(md => `<tr class="border-b border-slate-200 dark:border-slate-700">
          <td class="p-2 text-xs font-bold">${this.esc(md.name)}</td>
          <td class="p-2 text-center"><input type="checkbox" ${dis} ${u.eff['view:' + md.id] ? 'checked' : ''} onchange="App._uePerm('view:${md.id}', this.checked)"></td>
          <td class="p-2 text-center">${md.edit ? `<input type="checkbox" ${dis} ${u.eff['edit:' + md.id] ? 'checked' : ''} onchange="App._uePerm('edit:${md.id}', this.checked)">` : '<span class="opacity-40">—</span>'}</td>
        </tr>`).join('');
      const globRows = GLOBAL_PERMS.map(g => `<label class="flex items-center gap-2 text-xs font-bold p-1.5"><input type="checkbox" ${dis} ${u.eff[g.k] ? 'checked' : ''} onchange="App._uePerm('${g.k}', this.checked)"> ${this.esc(g.n)}</label>`).join('');
      const asgList = u.subjects.map((a, i) => `<span class="inline-flex items-center gap-1 px-2 py-1 m-0.5 rounded-lg bg-blue-100 text-blue-900 text-xs font-bold">${this.esc(CLASS_LABELS_BN[a.cls] || a.cls)} · ${this.esc(GROUP_LABELS_BN[a.grp] || a.grp)} · ${this.esc(a.code)}${a.name ? ' ' + this.esc(a.name) : ''}<button type="button" ${dis} class="ml-1 text-rose-600 font-extrabold" onclick="App._ueDelSub(${i})">✕</button></span>`).join('') || '<span class="text-xs opacity-60">কোনো বিষয় নিয়োগ নেই</span>';
      m.innerHTML = `<div class="modern-card bg-white dark:bg-slate-900 w-full max-w-3xl p-4 sm:p-6 my-auto" role="dialog" aria-modal="true">
        <div class="flex items-start justify-between gap-3 border-b border-slate-200 dark:border-slate-700 pb-3 mb-4">
          <div><h3 class="text-lg font-extrabold">ব্যবহারকারীর ভূমিকা ও অনুমতি</h3><div class="font-mono text-xs break-all opacity-80">${this.esc(u.email)}</div></div>
          <button type="button" class="px-3 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-700 text-xs font-extrabold" onclick="App.closeUserEditor()">✕ বন্ধ</button>
        </div>
        ${u.owner ? '<div class="mb-3 p-3 rounded-xl bg-amber-100 text-amber-900 text-xs font-bold">মালিক সবসময় অ্যাডমিন। মালিকের ভূমিকা বা অনুমতি বদলানো বা লক করা যায় না।</div>' : ''}
        <label class="block text-xs font-extrabold mb-1">ভূমিকা</label>
        <select ${dis} class="modern-input font-bold w-full sm:w-72 mb-4" onchange="App._ueRole(this.value)">${this._roleOptionsHtml(u.role)}</select>
        ${scopedRole ? `
        <div class="mb-4 p-3 rounded-xl border border-slate-200 dark:border-slate-700">
          <div class="text-sm font-extrabold mb-2">শিক্ষকের নিয়োগ</div>
          ${u.role === 'classteacher' ? `<div class="mb-3"><div class="text-xs font-bold mb-1">শ্রেণী শিক্ষক: নিজের শ্রেণী ও বিভাগ (হাজিরার জন্য)</div>
            <div class="flex flex-wrap gap-2"><select ${dis} class="modern-input" onchange="App._ueCt('cls', this.value)"><option value="">— নেই —</option>${clsOpts(ctCls)}</select>
            <select ${dis} class="modern-input" ${ctCls ? '' : 'disabled'} onchange="App._ueCt('grp', this.value)">${ctCls ? grpOpts(ctCls, ctGrp) : ''}</select></div></div>` : ''}
          <div class="text-xs font-bold mb-1">নিজের বিষয় (নম্বর এন্ট্রির জন্য)</div>
          <div class="mb-2">${asgList}</div>
          <div class="flex flex-wrap items-end gap-2">
            <select ${dis} class="modern-input" onchange="App._ueAdd('cls', this.value)">${clsOpts(u.addCls)}</select>
            <select ${dis} class="modern-input" onchange="App._ueAdd('grp', this.value)">${grpOpts(u.addCls, u.addGrp)}</select>
          </div>
          <div class="mt-2 max-h-40 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-1">${subs.map(s => `<label class="flex items-center gap-2 text-xs p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800"><input type="checkbox" ${dis} ${u.pick.has(String(s.code)) ? 'checked' : ''} onchange="App._uePick('${this.esc(String(s.code))}', this.checked)"> ${this.esc(String(s.code))} - ${this.esc(s.name || '')}</label>`).join('') || '<div class="text-xs opacity-60 p-1">এই শ্রেণী/বিভাগে বিষয় পাওয়া যায়নি</div>'}</div>
          <button type="button" ${dis} class="mt-2 px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-extrabold" onclick="App._ueAddSubjects()">+ বাছাই করা বিষয় যোগ করুন</button>
          <div class="mt-2 text-[11px] opacity-70">শিক্ষক ভূমিকায় নম্বর ও হাজিরা সবসময় এই নিয়োগের মধ্যেই সীমিত থাকে। সীমা ছাড়া অ্যাক্সেস দিতে ভূমিকা "অ্যাডমিন" করে অনুমতি টিক দিয়ে কমান।</div>
        </div>` : ''}
        <div class="mb-3"><div class="text-sm font-extrabold mb-1">অনুমতি ম্যাট্রিক্স <span class="text-xs font-bold opacity-70">(ভূমিকার ডিফল্ট থেকে ভিন্ন টিকগুলো কাস্টম হিসেবে সংরক্ষিত হয়)</span></div>
          <div class="overflow-x-auto"><table class="w-full text-sm"><thead><tr class="text-xs bg-slate-100 dark:bg-slate-800"><th class="p-2 text-left">মডিউল</th><th class="p-2">দেখা</th><th class="p-2">সম্পাদনা</th></tr></thead><tbody>${permRows}</tbody></table></div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-1 mt-2">${globRows}</div>
        </div>
        <div class="flex flex-wrap justify-end gap-2 pt-3 border-t border-slate-200 dark:border-slate-700">
          ${u.owner ? '' : '<button type="button" class="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-700 text-xs font-extrabold" onclick="App._ueResetPerms()">ডিফল্টে ফেরান</button>'}
          <button type="button" class="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-700 text-xs font-extrabold" onclick="App.closeUserEditor()">বাতিল</button>
          ${u.owner ? '' : '<button type="button" class="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold" onclick="App.saveUserEditor()">সংরক্ষণ করুন</button>'}
        </div>
      </div>`;
    },
    _uePerm(key, on) {
      const u = this._ue; if (!u || u.owner) return;
      u.eff[key] = !!on;
      if (key.startsWith('edit:') && on) u.eff['view:' + key.slice(5)] = true;          // সম্পাদনা মানে দেখাও
      if (key.startsWith('view:') && !on && u.eff['edit:' + key.slice(5)] !== undefined) u.eff['edit:' + key.slice(5)] = false;
      this._renderUserEditor();
    },
    _ueRole(role) {
      const u = this._ue; if (!u || u.owner) return;
      u.role = role;
      ALL_KEYS.forEach(k => { u.eff[k] = this._roleDefault(role, k); });                // ভূমিকা বদলালে ডিফল্ট অনুমতি
      this._renderUserEditor();
    },
    _ueResetPerms() {
      const u = this._ue; if (!u || u.owner) return;
      ALL_KEYS.forEach(k => { u.eff[k] = this._roleDefault(u.role, k); });
      this._renderUserEditor();
    },
    _ueCt(field, val) {
      const u = this._ue; if (!u || u.owner) return;
      if (field === 'cls') u.classTeacher = val ? { cls: val, grp: groupsFor(val)[0] } : null;
      else if (u.classTeacher) u.classTeacher.grp = val;
      this._renderUserEditor();
    },
    _ueAdd(field, val) {
      const u = this._ue; if (!u) return;
      if (field === 'cls') { u.addCls = val; u.addGrp = groupsFor(val)[0]; } else u.addGrp = val;
      u.pick = new Set();
      this._renderUserEditor();
    },
    _uePick(code, on) { const u = this._ue; if (!u) return; if (on) u.pick.add(String(code)); else u.pick.delete(String(code)); },
    _ueAddSubjects() {
      const u = this._ue; if (!u || u.owner) return;
      if (!u.pick.size) return this.toast('আগে এক বা একাধিক বিষয়ে টিক দিন।', 'warn');
      let subs = [];
      try { subs = this.getSubjectsForClassGroup(u.addCls, u.addGrp) || []; } catch (e) { subs = []; }
      u.pick.forEach(code => {
        if (u.subjects.some(a => String(a.cls) === String(u.addCls) && a.grp === u.addGrp && String(a.code) === String(code))) return;
        const s = subs.find(x => String(x.code) === String(code));
        u.subjects.push({ cls: u.addCls, grp: u.addGrp, code: String(code), name: s ? s.name : '' });
      });
      u.pick = new Set();
      this._renderUserEditor();
    },
    _ueDelSub(i) { const u = this._ue; if (!u || u.owner) return; u.subjects.splice(i, 1); this._renderUserEditor(); },
    async saveUserEditor() {
      const u = this._ue;
      if (!u || u.owner || !this.isAdmin()) return;
      const me = this.authInfo && norm(this.authInfo.email) === u.email;
      if (me && u.role !== 'admin' && !(await this.confirmBox('আপনি নিজের ভূমিকা অ্যাডমিন থেকে বদলাচ্ছেন। এরপর আপনি এই পেজ আর খুলতে পারবেন না। নিশ্চিত?', { title: 'নিজের ভূমিকা বদল', icon: '⚠️', danger: true, confirmText: 'হ্যাঁ, বদলান' }))) return;
      const old = (this.users || []).find(x => x && !String(x.email).startsWith('__') && norm(x.email) === u.email);
      const perms = {};
      ALL_KEYS.forEach(k => { if (!!u.eff[k] !== this._roleDefault(u.role, k)) perms[k] = !!u.eff[k]; });
      const scoped = u.role === 'classteacher' || u.role === 'subjectteacher';
      const rec = {
        email: u.email, role: u.role, perms,
        subjects: scoped ? u.subjects : [],
        classTeacher: u.role === 'classteacher' ? (u.classTeacher || null) : null,
        updatedAt: Date.now(), updatedBy: norm(this.authInfo.email)
      };
      this._auditCtx = { method: 'saveUserEditor', module: 'ব্যবহারকারী', action: 'ভূমিকা/অনুমতি পরিবর্তন', log: false, extra: '' };
      try { await this.db.put('users', rec); } finally { this._auditCtx = null; }
      this.users = await this.db.getAll('users');
      const oldRole = old ? ROLE_NAMES[old.role] : (this._hasMeta() ? ROLE_NAMES.pending : ROLE_NAMES.admin);
      this.logAudit('ব্যবহারকারী', 'ভূমিকা/অনুমতি পরিবর্তন', `${u.email}: ${oldRole} → ${ROLE_NAMES[u.role]}; কাস্টম অনুমতি ${Object.keys(perms).length}টি; বিষয়-নিয়োগ ${rec.subjects.length}টি`);
      if (scoped && !rec.subjects.length && !rec.classTeacher) this.toast('সংরক্ষিত — তবে কোনো নিয়োগ না থাকায় এই শিক্ষক নম্বর/হাজিরায় কিছু করতে পারবেন না।', 'warn');
      else this.toast('ব্যবহারকারীর ভূমিকা ও অনুমতি সংরক্ষিত ও সিঙ্ক হয়েছে।');
      this.closeUserEditor();
      this.applyRoles();
      this.renderUsersPage();
    },

    /* ==================== পরিবর্তন লগ দেখা (শুধু পড়া) ==================== */
    async renderAuditLog() {
      const body = byId('audit-tbody');
      if (!body || !this.isAdmin()) return;
      let all = [];
      try { all = await this.db.getAll('auditlog'); } catch (e) { all = []; }
      all.sort((a, b) => b.t - a.t);
      const fu = byId('audit-filter-user'), fm = byId('audit-filter-module'), fs = byId('audit-search');
      const users = Array.from(new Set(all.map(r => r.email))).sort();
      const mods = Array.from(new Set(all.map(r => r.module))).sort();
      const fill = (el, vals, label) => {
        if (!el) return;
        const cur = el.value;
        el.innerHTML = `<option value="">${label}</option>` + vals.map(v => `<option value="${this.esc(v)}">${this.esc(v)}</option>`).join('');
        if (vals.includes(cur)) el.value = cur;
      };
      fill(fu, users, 'সব ব্যবহারকারী');
      fill(fm, mods, 'সব মডিউল');
      const q = ((fs && fs.value) || '').trim().toLowerCase();
      let rows = all.filter(r => (!fu || !fu.value || r.email === fu.value) && (!fm || !fm.value || r.module === fm.value) &&
        (!q || `${r.action} ${r.detail} ${r.email}`.toLowerCase().includes(q)));
      const total = rows.length;
      const limit = this._auditLimit || 100;
      rows = rows.slice(0, limit);
      body.innerHTML = rows.map(r => `<tr class="border-b border-slate-200 dark:border-slate-700 align-top">
        <td class="p-2 text-xs whitespace-nowrap">${this.esc(new Date(r.t).toLocaleString('bn-BD'))}</td>
        <td class="p-2 text-xs font-mono break-all">${this.esc(r.email)}</td>
        <td class="p-2 text-xs">${this.esc(ROLE_NAMES[r.role] || r.role)}</td>
        <td class="p-2 text-xs font-bold">${this.esc(r.module)}</td>
        <td class="p-2 text-xs">${this.esc(r.action)}</td>
        <td class="p-2 text-xs">${this.esc(r.detail)}</td></tr>`).join('') || '<tr><td colspan="6" class="p-4 text-center opacity-60">কোনো লগ নেই</td></tr>';
      const more = byId('audit-more');
      if (more) { more.classList.toggle('hidden', total <= limit); more.textContent = `আরও দেখান (${total - limit}টি বাকি)`; }
      const cnt = byId('audit-count');
      if (cnt) cnt.textContent = `${total}টি এন্ট্রি`;
    },
    auditShowMore() { this._auditLimit = (this._auditLimit || 100) + 200; this.renderAuditLog(); }
  });

  /* ---------- App.db ইনস্ট্যান্সে ডাটাবেস-গেট ও লগ-হুক ---------- */
  ['put', 'bulkPut', 'delete', 'clear'].forEach(op => {
    App.db[op] = function (store, arg) {
      App._dbGate(store, op, arg);
      const ctx = App._auditCtx;
      const p = LocalDB.prototype[op].apply(this, arguments);       // secure-login-এর ট্র্যাকিং-যুক্ত মেথড (রানটাইমে খোঁজা হয়)
      if (ctx && ctx.log && !ctx.logged && store !== 'auditlog' && store !== 'users' && !(ctx.keep && store === 'settings') && App.authInfo) {
        ctx.logged = true;
        Promise.resolve(p).then(() => App._logFromCtx(ctx, store, op, arg)).catch(() => { /* লেখা ব্যর্থ হলে লগ নয় */ });
        if (ctx.keep) { clearTimeout(ctx.timer); if (App._auditCtx === ctx) App._auditCtx = ctx.prev; }
      }
      return p;
    };
  });

  /* ---------- বিদ্যমান ফাংশন মোড়ানো: loadAllFromDB (ভূমিকা লোড) ---------- */
  const origLoad = App.loadAllFromDB;
  App.loadAllFromDB = async function () {
    this._gateOff = true;                                             // ডিফল্ট ডাটা বসানোর মতো ভেতরের লেখা আটকাবে না
    try { await origLoad.apply(this, arguments); } finally { this._gateOff = false; }
    try { this.users = await this.db.getAll('users'); } catch (e) { this.users = []; }
    if (this.authInfo) {
      try { await this._seedUsersIfNeeded(); } catch (e) { console.warn('seed users', e); }
      this._rolesReady = true;
      try { this.applyRoles(); } catch (e) { console.warn('applyRoles', e); }
      if (this.isAdmin() && !this._pruned) { this._pruned = true; this.pruneAuditLog(); }
    }
  };

  /* ---------- ট্যাব পরিবর্তনে অনুমতি যাচাই ---------- */
  const origSwitch = App.switchTab;
  App.switchTab = function (t) {
    if (this._rolesReady && this.authInfo && !this._tabAllowed(t)) {
      const first = this._firstAllowedTab();
      this.toast('এই মডিউলে আপনার প্রবেশের অনুমতি নেই।', 'error');
      if (!first || first === t) { this._showRoleWall(true); return; }
      t = first;
    }
    origSwitch.call(this, t);
    if (t === 'users') this.renderUsersPage();
  };
  const origSync = App.syncAllUI;
  App.syncAllUI = function () {
    origSync.apply(this, arguments);
    if (this.activeTab === 'users' && !byId('user-editor')) this.renderUsersPage();
  };

  /* ---------- সাব-ট্যাবের অনুমতি ---------- */
  const origMarkSub = App.switchMarkSubTab;
  App.switchMarkSubTab = function (sub) {
    if (this._rolesReady && this.authInfo && !['blank-sheet', 'bulk-entry', 'single-entry'].includes(sub) && !this.can('subjectConfig')) {
      this.toast('বিষয় কনফিগ দেখার অনুমতি আপনার নেই।', 'error');
      return;
    }
    return origMarkSub.apply(this, arguments);
  };
  const origCert = App.switchCertSubTab;
  if (typeof origCert === 'function') {
    App.switchCertSubTab = function (type) {
      if (this._rolesReady && this.authInfo && type === 'receipt' && !this.can('view:fees')) {
        this.toast('ফি রসিদ দেখার অনুমতি আপনার নেই।', 'error');
        return;
      }
      return origCert.apply(this, arguments);
    };
  }

  /* ---------- শিক্ষকের ড্রপডাউন সীমা (নিয়োগ অনুযায়ী) ---------- */
  const origGrp = App.syncSmartGroupFilter;
  App.syncSmartGroupFilter = function (c, g) {
    origGrp.apply(this, arguments);
    if (this._rolesReady && this._isScoped()) this._filterGroupSelect(c, g);
  };
  const origPop = App.populateMarkSubjectsDropdown;
  App.populateMarkSubjectsDropdown = function () {
    origPop.apply(this, arguments);
    if (!(this._rolesReady && this._isScoped())) return;
    const el = byId('mk-subject');
    if (!el) return;
    const cls = (byId('mk-class') || {}).value, grp = (byId('mk-group') || {}).value;
    const codes = this._myAssign().subjects.filter(a => String(a.cls) === String(cls) && a.grp === grp).map(a => String(a.code));
    const before = el.value;
    Array.from(el.options).forEach(o => { const s = this.subjects.find(x => x.id === o.value); if (!s || !codes.includes(String(s.code))) o.remove(); });
    if (!el.options.length) el.innerHTML = '<option value="">— নিয়োগ নেই —</option>';
    if (el.value !== before) this.refreshMarkEntryView();
  };
  const origSingleDrop = App.populateSingleStudentDropdown;
  if (typeof origSingleDrop === 'function') {
    App.populateSingleStudentDropdown = function () {
      origSingleDrop.apply(this, arguments);
      if (!(this._rolesReady && this._isScoped())) return;
      const el = byId('smk-student');
      if (!el) return;
      const A = this._myAssign().subjects;
      Array.from(el.options).forEach(o => {
        const st = o.value ? this._studentOf(o.value) : null;
        if (o.value && !(st && A.some(a => String(a.cls) === String(st.cls) && a.grp === st.group))) o.remove();
      });
    };
  }
  // এক শিক্ষার্থীর সব বিষয়ের ফর্ম ও দ্রুত-সম্পাদনা মোডাল: নিয়োগের বাইরের বিষয়ের ঘর বন্ধ রাখা
  const lockRows = (self, tableId, uid) => {
    if (!(self._rolesReady && self._isScoped())) return;
    document.querySelectorAll(`#${tableId} tbody tr`).forEach(tr => {
      if (!tr.dataset.subcode) return;
      if (!self._markScopeOk(uid, tr.dataset.subcode)) {
        tr.querySelectorAll('input').forEach(i => { i.disabled = true; });
        tr.style.opacity = '.55';
        tr.title = 'এই বিষয়ে নম্বর দেওয়ার নিয়োগ আপনার নেই';
      }
    });
  };
  const origLoadSingle = App.loadSingleStudentMarks;
  if (typeof origLoadSingle === 'function') {
    App.loadSingleStudentMarks = function () {
      const r = origLoadSingle.apply(this, arguments);
      lockRows(this, 'single-stu-mark-table', (byId('smk-student') || {}).value);
      return r;
    };
  }
  const origQuick = App.openQuickMarkModal;
  if (typeof origQuick === 'function') {
    App.openQuickMarkModal = function (uid) {
      const r = origQuick.apply(this, arguments);
      lockRows(this, 'quick-modal-table', uid);
      return r;
    };
  }

  /* ---------- মেথড-গার্ড তালিকা ---------- */
  const attScope = function () {
    const cls = (byId('att-class') || {}).value, grp = (byId('att-group') || {}).value;
    return this._attScopeOk(cls, grp) ? null : 'আপনি শুধু নিজের শ্রেণীর হাজিরা সংরক্ষণ করতে পারবেন।';
  };
  const attDesc = function () {
    return `শ্রেণী ${(byId('att-class') || {}).value}, বিভাগ ${(byId('att-group') || {}).value}, মাস ${(byId('att-month') || {}).value}`;
  };
  const bulkScope = function () {
    const cls = (byId('mk-class') || {}).value, grp = (byId('mk-group') || {}).value;
    const sub = this.subjects.find(s => s.id === (byId('mk-subject') || {}).value);
    if (!sub) return null;                                           // বিষয় না থাকলে মূল ফাংশনই কিছু করবে না
    return this._markScopeOkClsGrp(cls, grp, sub.code) ? null : 'এই শ্রেণী/বিষয়ের নম্বর দেওয়ার নিয়োগ আপনার নেই।';
  };
  const bulkDesc = function () {
    const sub = this.subjects.find(s => s.id === (byId('mk-subject') || {}).value);
    return `শ্রেণী ${(byId('mk-class') || {}).value}, বিভাগ ${(byId('mk-group') || {}).value}, বিষয় ${sub ? sub.code : ''}, পরীক্ষা ${(byId('mk-exam') || {}).value}`;
  };
  const cfg = (action) => ({ keys: ['subjectConfig'], module: 'বিষয় কনফিগ', action });
  const SPECS = {
    saveStudent: { keys: ['edit:students'], module: 'শিক্ষার্থী', action: 'শিক্ষার্থী সংরক্ষণ' },
    importStudentsExcel: { keys: ['edit:students'], module: 'শিক্ষার্থী', action: 'Excel থেকে ইমপোর্ট', file: true },
    deleteStudent: { keys: ['edit:students', 'delete'], module: 'শিক্ষার্থী', action: 'শিক্ষার্থী মোছা' },
    updateStudentDOBInline: { keys: ['edit:agecalc'], module: 'বয়স হিসাব', action: 'জন্মতারিখ সংশোধন' },
    saveAttendanceGrid: { keys: ['edit:attendance'], module: 'হাজিরা', action: 'মাসিক হাজিরা সংরক্ষণ', scope: attScope, describe: attDesc },
    importAttendanceExcel: { keys: ['edit:attendance'], module: 'হাজিরা', action: 'Excel থেকে হাজিরা ইমপোর্ট', scope: attScope, describe: attDesc, file: true },
    saveBulkMarks: { keys: ['edit:subjects'], module: 'নম্বর', action: 'নম্বর সংরক্ষণ (শ্রেণীভিত্তিক)', scope: bulkScope, describe: bulkDesc },
    importMarksExcel: { keys: ['edit:subjects'], module: 'নম্বর', action: 'Excel থেকে নম্বর ইমপোর্ট', scope: bulkScope, describe: bulkDesc, file: true },
    saveSingleStudentMarks: { keys: ['edit:subjects'], module: 'নম্বর', action: 'নম্বর সংরক্ষণ (একজন শিক্ষার্থী)' },
    saveQuickModalMarks: { keys: ['edit:subjects'], module: 'নম্বর', action: 'নম্বর সংরক্ষণ (দ্রুত সম্পাদনা)' },
    saveEditSubject: cfg('বিষয় সম্পাদনা'),
    createBlock: cfg('পাস-রুল ব্লক তৈরি'),
    renameBlock: cfg('ব্লকের নাম পরিবর্তন'),
    setBlockRule: cfg('ব্লকের নিয়ম পরিবর্তন'),
    addToBlock: cfg('ব্লকে বিষয় যোগ'),
    removeFromBlock: cfg('ব্লক থেকে বিষয় সরানো'),
    dissolveBlock: cfg('ব্লক ভাঙা'),
    addCustomSubject: cfg('নতুন বিষয় যোগ'),
    deleteSubject: { keys: ['subjectConfig', 'delete'], module: 'বিষয় কনফিগ', action: 'বিষয় মোছা' },
    resetDefaultSubjects: cfg('ডিফল্ট বিষয়ে রিসেট'),
    executePromotion: { keys: ['edit:promotion'], module: 'প্রমোশন', action: 'প্রমোশন কার্যকর' },
    saveFeePayments: { keys: ['edit:fees'], module: 'ফি রসিদ', action: 'ফি আদায় সংরক্ষণ' },
    voidFeeRecord: { keys: ['edit:fees'], module: 'ফি রসিদ', action: 'ফি রেকর্ড বাতিল' },
    saveSettings: { keys: ['settings'], module: 'সেটিংস', action: 'প্রতিষ্ঠান প্রোফাইল সংরক্ষণ' },
    addSessionPrompt: { keys: ['settings'], module: 'সেটিংস', action: 'নতুন শিক্ষাবর্ষ যোগ' },
    removeCurrentSession: { keys: ['settings'], module: 'সেটিংস', action: 'শিক্ষাবর্ষ মোছা' },
    clearAdminPin: { keys: ['settings'], module: 'সেটিংস', action: 'অ্যাডমিন পিন সরানো' },
    exportFullBackup: { keys: ['backup'], module: 'ব্যাকআপ', action: 'ব্যাকআপ ডাউনলোড' },
    importFullBackup: { keys: ['restore'], module: 'ব্যাকআপ', action: 'ব্যাকআপ থেকে রিস্টোর', describe: () => 'ব্যাকআপ ফাইল থেকে পুনঃস্থাপন', file: true },
    printHTML: { keys: ['print'], module: 'প্রিন্ট', action: 'প্রিন্ট', sync: true, logDirect: true }
  };
  Object.keys(SPECS).forEach(name => App._guardMethod(name, SPECS[name]));

  // মেথডের ভেতরের অ্যাসিঙ্ক কলব্যাকে (যেমন Excel ইমপোর্টের FileReader) আটকানো ত্রুটির জন্য বন্ধুত্বপূর্ণ বার্তা
  window.addEventListener('unhandledrejection', (ev) => {
    if (ev && ev.reason && ev.reason.__roleDenied) { ev.preventDefault(); App.toast(ev.reason.message, 'error'); }
  });
  // ব্যবহারকারী-পেজের ফিল্টার বদলালে লগ আবার আঁকা
  document.addEventListener('change', (ev) => {
    if (ev.target && (ev.target.id === 'audit-filter-user' || ev.target.id === 'audit-filter-module')) App.renderAuditLog();
  });
  document.addEventListener('input', (ev) => {
    if (ev.target && ev.target.id === 'audit-search') App.renderAuditLog();
  });
})();

/* ==================== MODULE 13: রঙের থিম (ঐচ্ছিক, প্রতি ডিভাইসের নিজস্ব পছন্দ) ====================
 * - থিম শুধু পর্দার রং বদলায়; প্রিন্ট ও মার্কশিট/আইডি কার্ড/প্রবেশপত্র/সনদের রং সবসময় ডিফল্ট থাকে।
 * - পছন্দ localStorage-এর 'serp_color' কী-তে থাকে (ডার্ক/লাইট মোডের মতোই ডিভাইস-ভিত্তিক, Drive সিঙ্কে যায় না)।
 * - ডার্ক/লাইট মোড আলাদা; যেকোনো থিমের সাথে দুটোই চলে।
 */
(function () {
  'use strict';
  const THEMES = [
    { key: 'default', name: 'ডিফল্ট টিল', sub: 'বর্তমান চেহারা', sw: ['#0b2830', '#187487', '#c8962e'], bar: '#1e3a8a' },
    { key: 'royal', name: 'রয়্যাল ব্লু', sub: 'নীল ও ইন্ডিগো', sw: ['#10224f', '#2563eb', '#4f46e5'], bar: '#10224f' },
    { key: 'violet', name: 'ভায়োলেট', sub: 'বেগুনি ও ম্যাজেন্টা', sw: ['#2e1065', '#7c3aed', '#a21caf'], bar: '#2e1065' },
    { key: 'emerald', name: 'এমারেল্ড গ্রিন', sub: 'সবুজ ও টিল', sw: ['#022c22', '#047857', '#0f766e'], bar: '#022c22' }
  ];
  const KEY = 'serp_color';
  const get = () => { try { const v = localStorage.getItem(KEY); return THEMES.some(t => t.key === v) ? v : 'default'; } catch (e) { return 'default'; } };

  Object.assign(App, {
    COLOR_THEMES: THEMES,
    getColorTheme() { return get(); },
    applyColorTheme(key, persist) {
      if (!THEMES.some(t => t.key === key)) key = 'default';
      const html = document.documentElement;
      if (key === 'default') html.removeAttribute('data-color'); else html.setAttribute('data-color', key);
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', THEMES.find(t => t.key === key).bar);
      if (persist) { try { if (key === 'default') localStorage.removeItem(KEY); else localStorage.setItem(KEY, key); } catch (e) { /* ignore */ } }
      this._renderColorMenu();
    },
    initColorThemes() {
      if (this._colorInit) return;
      this._colorInit = true;
      this.applyColorTheme(get(), false);
      document.addEventListener('click', (ev) => {
        const m = document.getElementById('color-theme-menu');
        if (m && !m.contains(ev.target) && !ev.target.closest('#color-theme-btn')) this.closeColorMenu();
      });
      document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape') this.closeColorMenu(); });
      window.addEventListener('resize', () => this.closeColorMenu());
    },
    toggleColorMenu(ev) {
      if (ev && ev.stopPropagation) ev.stopPropagation();
      if (document.getElementById('color-theme-menu')) return this.closeColorMenu();
      const btn = document.getElementById('color-theme-btn');
      const m = document.createElement('div');
      m.id = 'color-theme-menu';
      m.className = 'no-print';
      m.setAttribute('role', 'menu');
      document.body.appendChild(m);
      this._renderColorMenu();
      const r = btn ? btn.getBoundingClientRect() : { left: 8, bottom: 60 };
      m.style.top = Math.round(r.bottom + 6) + 'px';
      m.style.left = Math.max(8, Math.min(Math.round(r.left), window.innerWidth - m.offsetWidth - 8)) + 'px';
      if (btn) btn.setAttribute('aria-expanded', 'true');
    },
    closeColorMenu() {
      const m = document.getElementById('color-theme-menu');
      if (m) m.remove();
      const btn = document.getElementById('color-theme-btn');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    },
    chooseColorTheme(key) {
      this.applyColorTheme(key, true);
      const t = THEMES.find(x => x.key === key);
      this.toast(`রঙের থিম: ${t ? t.name : ''}`);
      this.closeColorMenu();
    },
    _renderColorMenu() {
      const m = document.getElementById('color-theme-menu');
      if (!m) return;
      const cur = get();
      m.innerHTML = '<div class="ct-title">রঙের থিম বাছুন</div>' + THEMES.map(t => `
        <button type="button" role="menuitemradio" aria-checked="${t.key === cur}" class="ct-opt" onclick="App.chooseColorTheme('${t.key}')">
          <span class="ct-sw">${t.sw.map(c => `<i style="background:${c}"></i>`).join('')}</span>
          <span>${this.esc(t.name)}<span class="ct-sub">${this.esc(t.sub)}</span></span>
          <span class="ct-ok">${t.key === cur ? '✓' : ''}</span>
        </button>`).join('');
    }
  });
  document.addEventListener('DOMContentLoaded', () => App.initColorThemes());
})();


/* ==================== MODULE 14: গেট হাজিরা — স্কুলে প্রবেশ ও বের হওয়া (আইডি কার্ডের QR স্ক্যান) ====================
 * - ১১ নম্বর মডিউল (পরীক্ষার QR হাজিরা) অপরিবর্তিত। এখান থেকে শুধু তার লাইব্রেরি-লোডার, বিপ, UID-চেনা ও সময়ের হেল্পার ব্যবহার হয়;
 *   ক্যামেরা-লুপ গেটের নিজস্ব ঘরের (gate-*) সাথে বাঁধা আলাদা কপি।
 * - ডাটা আলাদা `gatelog` স্টোরে: এক রেকর্ড = এক তারিখ + এক শিক্ষার্থী (id = শিক্ষাবর্ষ_তারিখ_UID)।
 *   id '__config__' রেকর্ডে স্কুলের সময়/নিয়ম থাকে (সব ডিভাইসে সিঙ্ক হয়, গেটম্যানের ফোনেও আসে)।
 * - ৪ নম্বর হাজিরা গ্রিডে গেটের ডাটা শুধু ফাঁকা ঘরে বসে (শিক্ষকের হাতে-দেওয়া মান সবসময় অগ্রাধিকার পায়);
 *   এজন্য loadAttendanceGrid / saveAttendanceGrid / getStudentYearlyAttendance বাইরে থেকে মোড়ানো — ভেতরের কোড বদলানো হয়নি।
 */
(function () {
  'use strict';
  const byId = (id) => document.getElementById(id);
  const CFG_ID = '__config__';
  const DEF = { start: '10:00', lateAfter: '10:15', end: '16:00', earlyLeave: 'P', gapMin: 2, mode: 'inout', waTemplate: '' };
  const colorFor = (v) => v === 'P' ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 font-extrabold'
    : v === 'A' ? 'bg-rose-500/20 text-rose-700 dark:text-rose-300 font-extrabold'
    : v === 'L' ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300 font-extrabold'
    : v === 'W' ? 'bg-purple-500/15 text-purple-700 dark:text-purple-300 font-bold' : '';

  Object.assign(App, {
    gatelog: [],
    _gateCfgRec: null,
    _gateStream: null, _gateRaf: 0, _gateFacing: 'environment', _gateLastText: '', _gateLastAt: 0,
    _gateBusy: false, _gateDet: null, _gateDetBusy: false, _gateWakeLock: null,

    /* ---------- সেটিং ও হেল্পার ---------- */
    gateCfg() {
      const c = Object.assign({}, DEF, this._gateCfgRec || {});
      c.gapMin = parseFloat(c.gapMin); if (isNaN(c.gapMin) || c.gapMin < 0) c.gapMin = DEF.gapMin;
      if (!['P', 'L', 'A'].includes(c.earlyLeave)) c.earlyLeave = 'P';
      if (!['inout', 'in'].includes(c.mode)) c.mode = 'inout';
      return c;
    },
    gateDate() { const el = byId('gate-date'); return (el && el.value) || this.todayStr(); },
    _gateId(date, uid) { return `${this.session}_${date}_${uid}`; },
    /** আইডি কার্ড/প্রবেশপত্র/মার্কশিট/সনদের "ID:..." এবং ফি রসিদের "STU=..." — দুটোই চেনা যায় */
    _gateUid(text) {
      const t = String(text || '');
      if (/ID:([^|\s]+)/i.test(t)) return this.parseQrUid(t);
      const m = t.match(/STU=([^|\s]+)/i);
      return m ? m[1] : this.parseQrUid(t);
    },
    _gateUpsert(rec) {
      const i = this.gatelog.findIndex(x => x.id === rec.id);
      if (i >= 0) this.gatelog[i] = rec; else this.gatelog.push(rec);
    },
    _gateIsEarly(rec) {
      if (!rec || rec.absent || rec.inside || !rec.outTime) return false;
      const end = (rec.cfg && rec.cfg.end) || this.gateCfg().end;
      return rec.outTime.slice(0, 5) < end;
    },
    /** গেটের রেকর্ড থেকে হাজিরার মান: 'P' | 'L' | 'A' */
    _gateValue(rec) {
      if (!rec) return '';
      if (rec.absent) return 'A';
      return this._gateIsEarly(rec) ? this.gateCfg().earlyLeave : 'P';
    },
    _gateDateWarn() {
      const box = byId('gate-date-warn'); if (!box) return;
      const d = this.gateDate();
      if (d === this.todayStr()) { box.classList.add('hidden'); box.classList.remove('flex'); box.innerHTML = ''; return; }
      box.classList.remove('hidden'); box.classList.add('flex');
      box.innerHTML = `<span>⚠ আপনি এখন <b>${this.esc(d)}</b> তারিখের গেট হাজিরা দেখছেন। এখন স্ক্যান করলে সেটিও এই তারিখেই সেভ হবে।</span>
        <button type="button" onclick="App.gateGoToday()" class="bg-amber-600 hover:bg-amber-500 text-white px-3 py-1.5 rounded-lg">আজকের তারিখে ফিরুন</button>`;
    },
    gateGoToday() { const el = byId('gate-date'); if (el) el.value = this.todayStr(); this.renderGate(); },

    /* ---------- মূল এন্ট্রি: IN / OUT ---------- */
    async gateRecord(uid, via = 'QR', opts = {}) {
      const stu = (this.students || []).find(s => s.session === this.session && s.uid === uid);
      if (!stu) {
        return { kind: 'error', stu: null, rec: null, changed: false,
          msg: `চেনা যায়নি${opts.raw ? ': ' + String(opts.raw).slice(0, 40) : ''} — এই শিক্ষাবর্ষে এমন শিক্ষার্থী নেই (অন্য শিক্ষাবর্ষের কার্ড বা ভুল QR হতে পারে)` };
      }
      const cfg = this.gateCfg();
      const date = this.gateDate();
      const now = this.nowTimeStr();
      const id = this._gateId(date, uid);
      const by = this.authInfo ? this.authInfo.email : '';
      let rec = this.gatelog.find(x => x.id === id);
      const base = { session: this.session, date, uid, cls: stu.cls, group: stu.group, roll: stu.roll, nameBn: stu.nameBn, nameEn: stu.nameEn };

      if (!rec || rec.absent) {                                            // প্রথম IN (অথবা "দিন বন্ধ"-এ A হওয়ার পর দেরিতে আসা)
        if (opts.only === 'OUT') return { kind: 'skip', stu, rec, changed: false, msg: 'আজ এখনো আসেনি' };
        const wasAbsent = !!(rec && rec.absent);
        const late = now.slice(0, 5) > cfg.lateAfter;
        rec = { ...base, id, absent: false, inTime: now, outTime: '', inside: true, late, cfg: { late: cfg.lateAfter, end: cfg.end }, logs: [{ type: 'IN', time: now, via, by }], by };
        await this.db.put('gatelog', rec);
        this._gateUpsert(rec);
        return { kind: late ? 'late' : 'ok', stu, rec, changed: true,
          msg: wasAbsent ? 'দিন বন্ধের পরে এসেছে — হাজিরা ঠিক করা হয়েছে' : late ? `দেরিতে প্রবেশ (${cfg.lateAfter}-এর পরে)` : 'স্কুলে প্রবেশ নথিভুক্ত হয়েছে' };
      }

      rec = { ...rec, logs: Array.isArray(rec.logs) ? rec.logs.slice() : [] };
      const last = rec.logs[rec.logs.length - 1];
      if (!opts.force && cfg.mode === 'in') {
        return { kind: 'warn', stu, rec, changed: false, msg: 'আজ আগেই আসা (IN) নথিভুক্ত — "শুধু আসা" মোডে আবার এন্ট্রি হয় না' };
      }
      const secs = last ? this._toSec(now) - this._toSec(last.time) : 1e9;
      if (!opts.force && last && secs >= 0 && secs < cfg.gapMin * 60) {
        return { kind: 'warn', stu, rec, changed: false, msg: `এইমাত্র স্ক্যান হয়েছে (${cfg.gapMin} মিনিটের মধ্যে) — আবার এন্ট্রি হয়নি` };
      }
      const type = rec.inside ? 'OUT' : 'IN';
      if (opts.only && type !== opts.only) return { kind: 'skip', stu, rec, changed: false, msg: type === 'OUT' ? 'আগেই ভেতরে আছে' : 'আগেই বাইরে' };
      rec.logs.push({ type, time: now, via, by });
      if (type === 'OUT') { rec.outTime = now; rec.inside = false; } else { rec.inside = true; rec.outTime = ''; }
      rec.by = by;
      await this.db.put('gatelog', rec);
      this._gateUpsert(rec);
      const early = type === 'OUT' && this._gateIsEarly(rec);
      return { kind: type === 'OUT' ? 'out' : 'back', stu, rec, changed: true,
        msg: type === 'OUT' ? (early ? `বের হয়েছে — স্কুল শেষের (${(rec.cfg && rec.cfg.end) || cfg.end}) আগে` : 'বের হয়েছে (OUT)') : 'আবার প্রবেশ (IN)' };
    },

    async gateScan(text, via = 'QR') {
      if (this._gateBusy) return;
      this._gateBusy = true;
      try {
        const uid = this._gateUid(text);
        const res = await this.gateRecord(uid, via, { raw: text });
        if (!res) return;                                                   // অনুমতি না থাকলে গার্ড আগেই বার্তা দিয়েছে
        this.beep(res.kind !== 'error' && res.kind !== 'warn');
        this.gateShowResult(res);
        if (res.changed) this.renderGate();
      } catch (e) { console.warn('gateScan', e); }
      finally { this._gateBusy = false; }
    },
    _onGateText(text) {
      const now = Date.now();
      if (text !== this._gateLastText || now - this._gateLastAt > 3000) {
        this._gateLastText = text; this._gateLastAt = now;
        this.gateScan(text, 'QR');
      } else this._gateLastAt = now;
    },

    gateManualSearch() {
      const box = byId('gate-manual-list'); if (!box) return;
      const q = ((byId('gate-manual') || {}).value || '').trim().toLowerCase();
      if (!q) { box.innerHTML = ''; return; }
      const cls = (byId('gate-f-class') || {}).value || 'ALL';
      const date = this.gateDate();
      const list = (this.students || []).filter(s => s.session === this.session && (cls === 'ALL' || s.cls === cls) &&
        (String(s.uid).toLowerCase().includes(q) || String(s.roll) === q || (s.nameBn || '').toLowerCase().includes(q) || (s.nameEn || '').toLowerCase().includes(q)))
        .sort((a, b) => Number(a.cls) - Number(b.cls) || String(a.group).localeCompare(b.group) || a.roll - b.roll).slice(0, 8);
      if (!list.length) { box.innerHTML = '<div class="text-xs text-slate-500 p-2">কোনো শিক্ষার্থী পাওয়া যায়নি</div>'; return; }
      box.innerHTML = list.map(s => {
        const r = this.gatelog.find(x => x.id === this._gateId(date, s.uid));
        const st = !r || r.absent ? ['আসেনি', 'আসা (IN)', 'bg-emerald-600'] : r.inside ? ['ভেতরে', 'যাওয়া (OUT)', 'bg-cyan-600'] : ['বাইরে', 'আবার আসা (IN)', 'bg-orange-600'];
        return `<div class="flex items-center gap-3 p-2 rounded-xl border border-slate-200 dark:border-slate-700">
          <img src="${s.photo || ''}" class="w-10 h-12 object-cover rounded-lg bg-slate-200" alt="" />
          <div class="min-w-0 flex-1"><div class="font-bold text-sm truncate">${this.esc(s.nameBn)}</div>
            <div class="text-[11px] text-slate-500">${CLASS_LABELS_BN[s.cls]} • ${GROUP_LABELS_BN[s.group]} • রোল ${s.roll} • ${this.esc(s.uid)} • <b>${st[0]}</b></div></div>
          <button type="button" onclick="App.gateManualPick(${this.esc(JSON.stringify(s.uid))})" class="${st[2]} text-white text-xs font-bold px-3 py-2 rounded-xl whitespace-nowrap">${st[1]}</button></div>`;
      }).join('');
    },
    async gateManualPick(uid) {
      const res = await this.gateRecord(uid, 'Manual', { force: true });
      if (!res) return;
      this.beep(res.kind !== 'error' && res.kind !== 'warn');
      this.gateShowResult(res);
      if (res.changed) {
        this.logAudit('গেট হাজিরা', 'হাতে এন্ট্রি', `${res.stu.nameBn} (${res.stu.uid}) — ${res.kind === 'out' ? 'OUT' : 'IN'} • ${res.rec.date}`);
        this.renderGate();
        this.gateManualSearch();
      }
    },

    /* ---------- দিন বন্ধ (শুধু অ্যাডমিন) ---------- */
    _gateIsWeekend(date) { const d = new Date(date + 'T00:00:00').getDay(); return d === 5 || d === 6; },
    async gateDayClose() {
      const date = this.gateDate();
      const roster = (this.students || []).filter(s => s.session === this.session);
      if (!roster.length) return this.toast('এই শিক্ষাবর্ষে কোনো শিক্ষার্থী নেই।', 'warn');
      const have = new Set(this.gatelog.filter(r => r.session === this.session && r.date === date).map(r => r.uid));
      if (this._gateIsWeekend(date) && !have.size) return this.toast('এটি সাপ্তাহিক ছুটির দিন (শুক্র/শনি) এবং কোনো স্ক্যান নেই — "দিন বন্ধ" লাগবে না।', 'warn');
      const missing = roster.filter(s => !have.has(s.uid));
      if (!missing.length) return this.toast('সবাই আজ স্ক্যান হয়েছে — অনুপস্থিত কেউ নেই।', 'warn');
      const ok = await this.confirmBox(`${date} তারিখে স্ক্যান হয়নি এমন ${this.bnNum(missing.length)} জন শিক্ষার্থীকে অনুপস্থিত (A) চিহ্নিত করা হবে। পরে কেউ স্ক্যান করলে তার হাজিরা নিজে থেকে ঠিক হয়ে যাবে। নিশ্চিত?`,
        { title: 'দিন বন্ধ করুন', icon: '🔒', confirmText: 'হ্যাঁ, দিন বন্ধ করুন' });
      if (!ok) return;
      const by = this.authInfo ? this.authInfo.email : '', now = this.nowTimeStr();
      const recs = missing.map(s => ({ id: this._gateId(date, s.uid), session: this.session, date, uid: s.uid, cls: s.cls, group: s.group, roll: s.roll,
        nameBn: s.nameBn, nameEn: s.nameEn, absent: true, inTime: '', outTime: '', inside: false, late: false, logs: [], by, closedAt: now }));
      await this.db.bulkPut('gatelog', recs);
      recs.forEach(r => this._gateUpsert(r));
      this.toast(`দিন বন্ধ: ${this.bnNum(recs.length)} জন অনুপস্থিত (A) চিহ্নিত হয়েছে।`);
      this.logAudit('গেট হাজিরা', 'দিন বন্ধ', `${date} — ${recs.length} জন অনুপস্থিত চিহ্নিত`);
      this.renderGate();
    },
    async gateUndoClose() {
      const date = this.gateDate();
      const list = this.gatelog.filter(r => r.session === this.session && r.date === date && r.absent && !(r.logs && r.logs.length));
      if (!list.length) return this.toast('এই তারিখে "দিন বন্ধ" করা অনুপস্থিত রেকর্ড নেই।', 'warn');
      const ok = await this.confirmBox(`${date} তারিখের "দিন বন্ধ" বাতিল করা হবে — ${this.bnNum(list.length)} জনের অনুপস্থিত চিহ্ন সরে যাবে। নিশ্চিত?`, { title: 'দিন বন্ধ বাতিল', icon: '↩', danger: true, confirmText: 'হ্যাঁ, বাতিল করুন' });
      if (!ok) return;
      for (const r of list) await this.db.delete('gatelog', r.id);
      this.gatelog = this.gatelog.filter(r => !list.includes(r));
      this.logAudit('গেট হাজিরা', 'দিন বন্ধ বাতিল', `${date} — ${list.length} জনের অনুপস্থিত চিহ্ন সরানো হয়েছে`);
      this.renderGate();
    },
    async gateDelete(id) {
      const rec = this.gatelog.find(r => r.id === id); if (!rec) return;
      const ok = await this.confirmBox(`"${rec.nameBn}" — ${rec.date} তারিখের গেট রেকর্ড মোছা হবে। নিশ্চিত?`, { title: 'গেট রেকর্ড মোছা', icon: '🗑', danger: true, confirmText: 'হ্যাঁ, মুছুন' });
      if (!ok) return;
      await this.db.delete('gatelog', id);
      this.gatelog = this.gatelog.filter(r => r.id !== id);
      this.logAudit('গেট হাজিরা', 'গেট রেকর্ড মোছা', `${rec.nameBn} (${rec.uid}) • ${rec.date}`);
      this.renderGate();
    },
    async saveGateConfig() {
      const v = (id) => (byId(id) || {}).value;
      const cfg = { start: v('gate-cfg-start'), lateAfter: v('gate-cfg-late'), end: v('gate-cfg-end'), earlyLeave: v('gate-cfg-early'), gapMin: parseFloat(v('gate-cfg-gap')), mode: v('gate-cfg-mode'), waTemplate: String(v('gate-cfg-wa') || '').trim() };
      const hm = /^\d{2}:\d{2}$/;
      if (![cfg.start, cfg.lateAfter, cfg.end].every(x => hm.test(x || ''))) return this.toast('স্কুলের তিনটি সময়ই দিন (যেমন ১০:০০)।', 'warn');
      if (!(cfg.start <= cfg.lateAfter && cfg.lateAfter < cfg.end)) return this.toast('সময়ের ক্রম ঠিক নয়: শুরু ≤ দেরির সীমা < স্কুল শেষ হতে হবে।', 'warn');
      if (isNaN(cfg.gapMin) || cfg.gapMin < 0) return this.toast('পরপর স্ক্যানের বিরতি (মিনিট) সঠিক দিন।', 'warn');
      const rec = { id: CFG_ID, ...cfg, updatedAt: Date.now(), updatedBy: this.authInfo ? this.authInfo.email : '' };
      await this.db.put('gatelog', rec);
      this._gateCfgRec = rec;
      this.toast('গেটের সময় ও নিয়ম সংরক্ষিত ও সিঙ্ক হয়েছে। (আগের স্ক্যানের "দেরি" চিহ্ন বদলায় না, নতুন স্ক্যান থেকে প্রযোজ্য)');
      this.logAudit('গেট হাজিরা', 'গেটের সময় ও নিয়ম সংরক্ষণ', `শুরু ${cfg.start}, দেরি ${cfg.lateAfter}, শেষ ${cfg.end}, আগে ছুটি → ${cfg.earlyLeave}, মোড ${cfg.mode}`);
      this.renderGate();
    },

    /* ---------- ক্যামেরা-ইঞ্জিন (১১ নম্বরের ধাঁচে, গেটের নিজস্ব ঘরে) ---------- */
    async startGateScan() {
      if (this._gateStream) return;
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        return this.toast('এই ব্রাউজারে ক্যামেরা সাপোর্ট নেই। HTTPS অথবা localhost-এ চালান।', 'error');
      }
      this._gateDet = null;
      if ('BarcodeDetector' in window) {
        try {
          const fm = await window.BarcodeDetector.getSupportedFormats();
          if (fm.includes('qr_code')) this._gateDet = new window.BarcodeDetector({ formats: ['qr_code'] });
        } catch (e) { this._gateDet = null; }
      }
      if (!this._gateDet) {
        if (typeof jsQR === 'undefined') this.toast('QR রিডার লাইব্রেরি লোড হচ্ছে… একটু অপেক্ষা করুন', 'warn');
        const ok = await this.ensureJsQR();
        if (!ok) return this.toast('QR রিডার লাইব্রেরি (jsQR) লোড হয়নি — ইন্টারনেট দেখুন। ক্যামেরা ছাড়াও নিচের "হাতে এন্ট্রি" থেকে নাম/রোল/আইডি খুঁজে IN/OUT দেওয়া যাবে।', 'error');
      }
      try {
        this._gateStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: this._gateFacing }, width: { ideal: 1280 } }, audio: false });
        const v = byId('gate-video');
        v.srcObject = this._gateStream; await v.play();
        byId('gate-idle').classList.add('hidden');
        byId('gate-start-btn').classList.add('hidden');
        byId('gate-stop-btn').classList.remove('hidden');
        this._gateWake(true);
        this._gateLoop();
      } catch (err) {
        if (this._gateStream) this._gateStream.getTracks().forEach(t => t.stop());
        this._gateStream = null;
        const n = err && err.name;
        this.toast(n === 'NotAllowedError' || n === 'SecurityError' ? 'ক্যামেরার অনুমতি (Allow) দিন — ব্রাউজারের অ্যাড্রেস বারের ক্যামেরা আইকন থেকে।'
          : n === 'NotFoundError' || n === 'OverconstrainedError' ? 'এই ডিভাইসে কোনো ক্যামেরা পাওয়া যায়নি।'
          : n === 'NotReadableError' ? 'ক্যামেরাটি অন্য কোনো অ্যাপ/ট্যাব ব্যবহার করছে — সেটি বন্ধ করে আবার চেষ্টা করুন।'
          : (window.isSecureContext === false ? 'ক্যামেরার জন্য HTTPS অথবা localhost দরকার।' : 'ক্যামেরা চালু করা যায়নি।'), 'error');
      }
    },
    stopGateScan() {
      cancelAnimationFrame(this._gateRaf);
      if (this._gateStream) { this._gateStream.getTracks().forEach(t => t.stop()); this._gateStream = null; }
      this._gateWake(false);
      const v = byId('gate-video'); if (v) v.srcObject = null;
      const idle = byId('gate-idle'); if (idle) idle.classList.remove('hidden');
      const s1 = byId('gate-start-btn'), s2 = byId('gate-stop-btn');
      if (s1) s1.classList.remove('hidden');
      if (s2) s2.classList.add('hidden');
    },
    async switchGateCamera() {
      this._gateFacing = this._gateFacing === 'environment' ? 'user' : 'environment';
      if (this._gateStream) { this.stopGateScan(); await this.startGateScan(); }
    },
    /** স্ক্যানের সময় ফোনের স্ক্রিন ঘুমিয়ে না পড়ুক (সমর্থিত ব্রাউজারে) */
    async _gateWake(on) {
      try {
        if (on) { if (navigator.wakeLock && !this._gateWakeLock) this._gateWakeLock = await navigator.wakeLock.request('screen'); }
        else if (this._gateWakeLock) { await this._gateWakeLock.release(); this._gateWakeLock = null; }
      } catch (e) { this._gateWakeLock = null; }
    },
    _gateLoop() {
      const v = byId('gate-video'), cv = byId('gate-canvas');
      const ctx = cv.getContext('2d', { willReadFrequently: true });
      let last = 0;
      const tick = async (t) => {
        if (!this._gateStream) return;
        if (t - last > 110 && v.readyState >= 2 && v.videoWidth) {
          last = t;
          let text = '';
          try {
            if (this._gateDet) {
              if (!this._gateDetBusy) {
                this._gateDetBusy = true;
                try { const codes = await this._gateDet.detect(v); if (codes && codes.length) text = codes[0].rawValue || ''; }
                finally { this._gateDetBusy = false; }
              }
            } else if (typeof jsQR === 'function') {
              const sc = Math.min(1, 720 / v.videoWidth);
              cv.width = Math.round(v.videoWidth * sc); cv.height = Math.round(v.videoHeight * sc);
              ctx.drawImage(v, 0, 0, cv.width, cv.height);
              const img = ctx.getImageData(0, 0, cv.width, cv.height);
              const code = jsQR(img.data, cv.width, cv.height, { inversionAttempts: 'dontInvert' });
              if (code && code.data) text = code.data;
            }
          } catch (e) { /* ফ্রেম বাদ */ }
          if (text) this._onGateText(text);
        }
        if (this._gateStream) this._gateRaf = requestAnimationFrame(tick);
      };
      this._gateRaf = requestAnimationFrame(tick);
    },

    /* ---------- পর্দা ---------- */
    gateShowResult(res) {
      const box = byId('gate-result'); if (!box || !res) return;
      const st = {
        ok: ['bg-green-600', '✔ স্কুলে প্রবেশ (IN)'], late: ['bg-yellow-600', '⏰ দেরিতে প্রবেশ (IN)'],
        out: ['bg-cyan-600', '↗ বের হয়েছে (OUT)'], back: ['bg-orange-600', '↩ আবার প্রবেশ (IN)'],
        warn: ['bg-red-600', 'ℹ এন্ট্রি হয়নি'], error: ['bg-red-600', '✖ ব্যর্থ']
      }[res.kind] || ['bg-slate-600', ''];
      const stu = res.stu, rec = res.rec;
      const times = rec ? `<div class="text-sm font-mono mt-1 opacity-95">IN: ${this.esc(rec.inTime || '—')} &nbsp;|&nbsp; OUT: ${this.esc(rec.outTime || '—')}</div>` : '';
      box.innerHTML = `<div class="${st[0]} text-white rounded-2xl p-4 flex items-center gap-4 animate-section">
        ${stu ? `<img src="${stu.photo || ''}" class="w-28 h-36 object-cover rounded-xl border-2 border-white/70 bg-white" alt="" />` : '<div class="w-28 h-36 rounded-xl bg-white/20 flex items-center justify-center text-5xl">?</div>'}
        <div class="min-w-0">
          <div class="text-sm font-bold opacity-90">${st[1]}</div>
          ${stu ? `<div class="text-2xl font-extrabold leading-tight">${this.esc(stu.nameBn)}</div>
            <div class="text-base opacity-95">${CLASS_LABELS_BN[stu.cls]} • ${GROUP_LABELS_BN[stu.group]} • রোল ${stu.roll}</div>
            <div class="text-xs font-mono opacity-90 mt-0.5">ID: ${this.esc(stu.uid)}</div>` : ''}
          <div class="text-sm font-bold mt-1">${this.esc(res.msg || '')}</div>${times}
        </div></div>`;
    },
    _gateData(dateArg) {
      const cls = (byId('gate-f-class') || {}).value || 'ALL';
      const date = dateArg || this.gateDate();
      const roster = (this.students || []).filter(s => s.session === this.session && (cls === 'ALL' || s.cls === cls))
        .sort((a, b) => Number(a.cls) - Number(b.cls) || String(a.group).localeCompare(b.group) || a.roll - b.roll);
      const recs = new Map(this.gatelog.filter(r => r.session === this.session && r.date === date).map(r => [r.uid, r]));
      const rows = roster.map(s => ({ s, r: recs.get(s.uid) || null }));
      const here = rows.filter(x => x.r && !x.r.absent);
      return { date, rows, here, inside: here.filter(x => x.r.inside), out: here.filter(x => !x.r.inside),
        late: here.filter(x => x.r.late), early: here.filter(x => this._gateIsEarly(x.r)),
        notyet: rows.filter(x => !x.r || x.r.absent), closed: rows.some(x => x.r && x.r.absent) };
    },
    renderGate() {
      const dEl = byId('gate-date'); if (!dEl) return;
      if (!dEl.value) dEl.value = this.todayStr();
      const big = byId('gate-date-big');
      if (big) { try { big.textContent = new Date(dEl.value + 'T00:00:00').toLocaleDateString('bn-BD', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { big.textContent = dEl.value; } }
      this._gateDateWarn();
      const cfg = this.gateCfg();
      const adm = byId('gate-admin-card');
      if (adm) {
        adm.classList.toggle('role-hidden', !this.can('settings'));
        if (!adm.contains(document.activeElement)) {
          const set = (id, v) => { const e = byId(id); if (e) e.value = v; };
          set('gate-cfg-start', cfg.start); set('gate-cfg-late', cfg.lateAfter); set('gate-cfg-end', cfg.end);
          set('gate-cfg-early', cfg.earlyLeave); set('gate-cfg-gap', cfg.gapMin); set('gate-cfg-mode', cfg.mode); set('gate-cfg-wa', cfg.waTemplate);
        }
      }
      const d = this._gateData();
      this.renderGateBulk(); this.renderGateHistory();
      const kpi = byId('gate-kpi');
      if (kpi) {
        const k = (n, label, cls) => `<div class="rounded-xl p-3 text-center ${cls}"><div class="text-2xl font-extrabold">${this.bnNum(n)}</div><div class="text-[11px] font-bold">${label}</div></div>`;
        kpi.innerHTML = k(d.rows.length, 'মোট শিক্ষার্থী', 'bg-slate-100 dark:bg-slate-800') + k(d.inside.length, 'এখন ভেতরে', 'bg-emerald-100 text-emerald-800') +
          k(d.out.length, 'বের হয়েছে', 'bg-cyan-100 text-cyan-800') + k(d.late.length, 'দেরিতে এসেছে', 'bg-yellow-100 text-yellow-800') +
          k(d.early.length, 'আগে ছুটি', 'bg-orange-100 text-orange-800') + k(d.notyet.length, d.closed ? 'অনুপস্থিত' : 'এখনো আসেনি', 'bg-rose-100 text-rose-800');
      }
      const view = (byId('gate-f-view') || {}).value || 'inside';
      const pick = { inside: d.inside, present: d.here, out: d.out, late: d.late, early: d.early, notyet: d.notyet }[view] || d.inside;
      const canDel = this.can(['edit:gate', 'delete']);
      const thead = byId('gate-thead'), tbody = byId('gate-table-body');
      if (thead) thead.innerHTML = '<tr><th class="p-2 text-left">ক্রম</th><th class="p-2 text-left">শ্রেণী</th><th class="p-2">রোল</th><th class="p-2 text-left">আইডি</th><th class="p-2 text-left">নাম</th><th class="p-2">IN</th><th class="p-2">OUT</th><th class="p-2">অবস্থা</th><th class="p-2">উৎস</th><th class="p-2 no-print"></th></tr>';
      if (tbody) {
        tbody.innerHTML = pick.map(({ s, r }, i) => {
          const chips = !r ? '<span class="px-2 py-0.5 rounded bg-rose-100 text-rose-800 font-bold">আসেনি</span>'
            : r.absent ? '<span class="px-2 py-0.5 rounded bg-rose-100 text-rose-800 font-bold">অনুপস্থিত (A)</span>'
            : `<span class="px-2 py-0.5 rounded font-bold ${r.inside ? 'bg-emerald-100 text-emerald-800' : 'bg-cyan-100 text-cyan-800'}">${r.inside ? 'ভেতরে' : 'বাইরে'}</span>` +
              (r.late ? ' <span class="px-2 py-0.5 rounded bg-yellow-100 text-yellow-800 font-bold">দেরি</span>' : '') +
              (this._gateIsEarly(r) ? ' <span class="px-2 py-0.5 rounded bg-orange-100 text-orange-800 font-bold">আগে ছুটি</span>' : '');
          const via = r && r.logs && r.logs.length ? (r.logs[0].via === 'Manual' ? 'হাতে' : 'QR') + (r.logs.length > 1 ? ` (${this.bnNum(r.logs.length)}বার)` : '') : '';
          return `<tr><td class="p-2">${this.bnNum(i + 1)}</td><td class="p-2">${CLASS_LABELS_BN[s.cls]} ${GROUP_LABELS_BN[s.group] || ''}</td><td class="p-2 text-center">${s.roll}</td>
            <td class="p-2 font-mono">${this.esc(s.uid)}</td><td class="p-2 font-bold">${this.esc(s.nameBn)}</td>
            <td class="p-2 text-center font-mono">${this.esc(r && r.inTime || '')}</td><td class="p-2 text-center font-mono">${this.esc(r && r.outTime || '')}</td>
            <td class="p-2">${chips}</td><td class="p-2 text-center">${via}</td>
            <td class="p-2 no-print text-right">${r && canDel ? `<button type="button" class="text-rose-600 font-extrabold" title="মুছুন" onclick="App.gateDelete(${this.esc(JSON.stringify(r.id))})">🗑</button>` : ''}</td></tr>`;
        }).join('') || '<tr><td colspan="10" class="p-4 text-center text-slate-400">এই তালিকায় কেউ নেই</td></tr>';
      }
    },

    /* ---------- ক্লাস-তালিকা থেকে একসাথে হাজিরা (স্ক্যানার কাজ না করলে) ---------- */
    _gateBulkSel: new Set(),
    _gateBulkStudents() {
      const cls = (byId('gate-b-class') || {}).value, grp = (byId('gate-b-group') || {}).value;
      if (!cls) return [];
      return (this.students || []).filter(s => s.session === this.session && s.cls === cls && (!grp || grp === 'ALL' || s.group === grp))
        .sort((a, b) => String(a.group).localeCompare(b.group) || a.roll - b.roll);
    },
    gateBulkClassChange() {
      const cls = (byId('gate-b-class') || {}).value, g = byId('gate-b-group');
      if (g) {
        const opts = cls ? ['6', '7', '8'].includes(cls) ? ['General'] : ['ALL', 'Science', 'Humanities', 'Business Studies'] : [];
        g.innerHTML = opts.map(v => `<option value="${v}">${v === 'ALL' ? 'সকল বিভাগ' : GROUP_LABELS_BN[v] || v}</option>`).join('');
      }
      this._gateBulkSel = new Set();
      this.renderGateBulk();
    },
    renderGateBulk() {
      const box = byId('gate-bulk-list'); if (!box) return;
      const list = this._gateBulkStudents();
      if (!list.length) { box.innerHTML = '<div class="text-xs text-slate-400 p-2">শ্রেণী বাছুন — ওই শ্রেণীর শিক্ষার্থীর তালিকা এখানে আসবে</div>'; this._gateBulkCount(); return; }
      const date = this.gateDate();
      const recs = new Map(this.gatelog.filter(r => r.session === this.session && r.date === date).map(r => [r.uid, r]));
      box.innerHTML = list.map(s => {
        const r = recs.get(s.uid);
        const st = !r || r.absent ? ['আসেনি', 'bg-rose-100 text-rose-800'] : r.inside ? ['ভেতরে', 'bg-emerald-100 text-emerald-800'] : ['বাইরে', 'bg-cyan-100 text-cyan-800'];
        return `<label class="flex items-center gap-2 px-1.5 py-0.5 text-[11px] leading-tight border-b border-slate-100 dark:border-slate-800 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/60">
          <input type="checkbox" class="shrink-0" ${this._gateBulkSel.has(s.uid) ? 'checked' : ''} onchange="App.gateBulkToggle(${this.esc(JSON.stringify(s.uid))}, this.checked)" />
          <span class="w-6 text-right font-mono shrink-0">${s.roll}</span>
          <span class="flex-1 truncate font-bold">${this.esc(s.nameBn)}</span>
          <span class="px-1.5 rounded font-bold shrink-0 ${st[1]}">${st[0]}</span>
          <span class="w-[88px] text-right font-mono shrink-0 text-slate-500">${r && !r.absent ? this.esc(r.inTime.slice(0, 5)) + (r.outTime ? '→' + this.esc(r.outTime.slice(0, 5)) : '') : ''}</span></label>`;
      }).join('');
      this._gateBulkCount();
    },
    _gateBulkCount() { const c = byId('gate-bulk-count'); if (c) c.textContent = `বাছাই: ${this.bnNum(this._gateBulkSel.size)} জন`; },
    gateBulkToggle(uid, on) { if (on) this._gateBulkSel.add(uid); else this._gateBulkSel.delete(uid); this._gateBulkCount(); },
    gateBulkAll(on) { this._gateBulkSel = on ? new Set(this._gateBulkStudents().map(s => s.uid)) : new Set(); this.renderGateBulk(); },
    gateBulkNotYet() {
      const date = this.gateDate();
      const have = new Set(this.gatelog.filter(r => r.session === this.session && r.date === date && !r.absent).map(r => r.uid));
      this._gateBulkSel = new Set(this._gateBulkStudents().filter(s => !have.has(s.uid)).map(s => s.uid));
      this.renderGateBulk();
    },
    async gateBulk(type) {
      const uids = Array.from(this._gateBulkSel);
      if (!uids.length) return this.toast('আগে তালিকা থেকে এক বা একাধিক শিক্ষার্থী বাছুন।', 'warn');
      let n = 0, skip = 0;
      for (const uid of uids) {
        const r = await this.gateRecord(uid, 'Bulk', { force: true, only: type });
        if (!r) return;                                                     // অনুমতি না থাকলে গার্ড বার্তা দিয়েছে
        if (r.changed) n++; else skip++;
      }
      this._gateBulkSel = new Set();
      this.toast(`${this.bnNum(n)} জনের ${type === 'IN' ? 'আসা (IN)' : 'যাওয়া (OUT)'} নথিভুক্ত হয়েছে${skip ? ` — ${this.bnNum(skip)} জন বাদ (আগেই ${type === 'IN' ? 'ভেতরে' : 'বাইরে/আসেনি'})` : ''}।`);
      if (n) this.logAudit('গেট হাজিরা', 'ক্লাস-তালিকা থেকে একসাথে ' + type, `${this.gateDate()} — ${n} জন`);
      this.renderGate();
    },

    /* ---------- সংরক্ষিত গেট হাজিরা — তারিখ অনুযায়ী (যেকোনো দিনের) ---------- */
    renderGateHistory() {
      const body = byId('gate-hist-body'); if (!body) return;
      const mEl = byId('gate-h-month');
      if (mEl && !mEl.value) mEl.value = this.gateDate().slice(0, 7);
      const month = mEl ? mEl.value : '';
      const by = new Map();
      this.gatelog.forEach(r => {
        if (r.session !== this.session || !r.date || (month && !r.date.startsWith(month))) return;
        const o = by.get(r.date) || { date: r.date, here: 0, late: 0, early: 0, absent: 0, scans: 0 };
        if (r.absent) o.absent++; else { o.here++; if (r.late) o.late++; if (this._gateIsEarly(r)) o.early++; o.scans += (r.logs || []).length; }
        by.set(r.date, o);
      });
      const days = Array.from(by.values()).sort((a, b) => b.date.localeCompare(a.date));
      const wd = ['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহস্পতি', 'শুক্র', 'শনি'];
      const canDel = this.can(['edit:gate', 'delete']);
      body.innerHTML = days.map(o => `<tr class="border-b border-slate-100 dark:border-slate-800">
        <td class="px-1.5 py-0.5 font-mono">${o.date} <span class="text-slate-400">${wd[new Date(o.date + 'T00:00:00').getDay()]}</span></td>
        <td class="px-1.5 py-0.5 text-center font-bold text-emerald-700">${this.bnNum(o.here)}</td><td class="px-1.5 py-0.5 text-center">${this.bnNum(o.late)}</td>
        <td class="px-1.5 py-0.5 text-center">${this.bnNum(o.early)}</td><td class="px-1.5 py-0.5 text-center text-rose-700">${this.bnNum(o.absent)}</td>
        <td class="px-1.5 py-0.5 text-right whitespace-nowrap">
          <button type="button" class="text-blue-700 font-bold" onclick="App.gateViewDay('${o.date}')">দেখুন</button>
          <button type="button" class="ml-2 text-emerald-700 font-bold" onclick="App.exportGateExcel('${o.date}')">Excel</button>
          ${canDel ? `<button type="button" class="ml-2 text-rose-600 font-bold" onclick="App.gateDeleteDay('${o.date}')">মুছুন</button>` : ''}</td></tr>`).join('')
        || '<tr><td colspan="6" class="p-3 text-center text-slate-400">এই মাসে কোনো গেট হাজিরা সংরক্ষিত নেই</td></tr>';
      const cnt = byId('gate-hist-count'); if (cnt) cnt.textContent = `${this.bnNum(days.length)} দিন`;
    },
    gateViewDay(date) {
      const el = byId('gate-date'); if (el) el.value = date;
      this.renderGate();
      const top = byId('tab-gate'); if (top && top.scrollIntoView) top.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    async gateDeleteDay(date) {
      const list = this.gatelog.filter(r => r.session === this.session && r.date === date);
      if (!list.length) return;
      const ok = await this.confirmBox(`${date} তারিখের সব গেট হাজিরা (${this.bnNum(list.length)}টি রেকর্ড) মোছা হবে। এটি ফেরানো যাবে না। নিশ্চিত?`, { title: 'দিনের গেট হাজিরা মোছা', icon: '🗑', danger: true, confirmText: 'হ্যাঁ, মুছুন' });
      if (!ok) return;
      for (const r of list) await this.db.delete('gatelog', r.id);
      this.gatelog = this.gatelog.filter(r => !list.includes(r));
      this.logAudit('গেট হাজিরা', 'দিনের গেট হাজিরা মোছা', `${date} — ${list.length}টি রেকর্ড`);
      this.renderGate();
    },
    exportGateExcel(dateArg) {
      const d = this._gateData(dateArg);
      const stat = (r) => !r ? 'Not yet' : r.absent ? 'Absent' : r.late ? 'Late' : 'Present';
      const rows = d.rows.map(({ s, r }) => ({ Date: d.date, Class: s.cls, Group: s.group, Roll: s.roll, UID: s.uid, Name: s.nameBn, Status: stat(r),
        In: r ? r.inTime : '', Out: r ? r.outTime : '', Inside: r && !r.absent ? (r.inside ? 'Yes' : 'No') : '', EarlyLeave: this._gateIsEarly(r) ? 'Yes' : '', Scans: r && r.logs ? r.logs.length : 0 }));
      const ws = XLSX.utils.json_to_sheet(rows);
      const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, 'Gate_Attendance');
      XLSX.writeFile(wb, `Gate_Attendance_${d.date}.xlsx`);
    },
    printGate() {
      const d = this._gateData();
      const view = (byId('gate-f-view') || {}).value || 'inside';
      const vlabel = { inside: 'এখন ভেতরে', present: 'উপস্থিত (সবাই)', out: 'বের হয়ে গেছে', late: 'দেরিতে আসা', early: 'আগে ছুটি', notyet: d.closed ? 'অনুপস্থিত' : 'এখনো আসেনি' }[view];
      const header = this.buildPrintSchoolHeader(`গেট হাজিরা রিপোর্ট — ${d.date} (${vlabel})`);
      const tbl = byId('gate-table').cloneNode(true);
      tbl.querySelectorAll('.no-print').forEach(e => e.remove());
      this.printHTML(`<div style="padding:2mm">${header}${tbl.outerHTML}</div>`, false);
    }
  });

  /* ---------- অনুমতি-গার্ড (ধাপ ১-এর ব্যবস্থায়) ---------- */
  App._guardMethod('gateRecord', { keys: ['edit:gate'], module: 'গেট হাজিরা', action: 'গেট স্ক্যান', noLog: true });
  App._guardMethod('gateBulk', { keys: ['edit:gate'], module: 'গেট হাজিরা', action: 'ক্লাস-তালিকা থেকে একসাথে', noLog: true });
  App._guardMethod('gateDeleteDay', { keys: ['edit:gate', 'delete'], module: 'গেট হাজিরা', action: 'দিনের গেট হাজিরা মোছা', noLog: true });
  App._guardMethod('gateManualPick', { keys: ['edit:gate'], module: 'গেট হাজিরা', action: 'হাতে এন্ট্রি', noLog: true });
  App._guardMethod('gateDayClose', { keys: ['edit:gate', 'settings'], module: 'গেট হাজিরা', action: 'দিন বন্ধ', noLog: true });
  App._guardMethod('gateUndoClose', { keys: ['edit:gate', 'settings'], module: 'গেট হাজিরা', action: 'দিন বন্ধ বাতিল', noLog: true });
  App._guardMethod('gateDelete', { keys: ['edit:gate', 'delete'], module: 'গেট হাজিরা', action: 'গেট রেকর্ড মোছা', noLog: true });
  App._guardMethod('saveGateConfig', { keys: ['settings'], module: 'গেট হাজিরা', action: 'গেটের সময় ও নিয়ম', noLog: true });

  /* ---------- লোড, ট্যাব ও রিফ্রেশ ---------- */
  const origLoad = App.loadAllFromDB;
  App.loadAllFromDB = async function () {
    await origLoad.apply(this, arguments);
    try {
      const all = await this.db.getAll('gatelog');
      this._gateCfgRec = all.find(r => r.id === CFG_ID) || null;
      this.gatelog = all.filter(r => r.id !== CFG_ID);
    } catch (e) { this.gatelog = []; this._gateCfgRec = null; }
  };
  const origSwitch = App.switchTab;
  App.switchTab = function (t) {
    const was = this.activeTab;
    const r = origSwitch.apply(this, arguments);
    if (this.activeTab === 'gate') this.renderGate();
    else if (was === 'gate') this.stopGateScan();
    return r;
  };
  const origSync = App.syncAllUI;
  App.syncAllUI = function () {
    origSync.apply(this, arguments);
    if (this.activeTab === 'gate') this.renderGate();
  };
  document.addEventListener('visibilitychange', () => {                // ট্যাব ফিরে এলে স্ক্রিন-জাগানো আবার চালু
    if (document.visibilityState === 'visible' && App._gateStream) App._gateWake(true);
  });

  /* ---------- ৪ নম্বর হাজিরা গ্রিডে গেটের ডাটা (শুধু ফাঁকা ঘরে) ---------- */
  App._gateOverlayGrid = function () {
    const table = byId('att-table'); if (!table || !this.gatelog.length) return;
    const month = (byId('att-month') || {}).value, cls = (byId('att-class') || {}).value, grp = (byId('att-group') || {}).value;
    const year = String(this.session);
    if (!/^\d{4}$/.test(year) || !month) return;
    const map = new Map();
    this.gatelog.forEach(r => { if (r.session === this.session && r.date && r.date.startsWith(`${year}-${month}-`)) map.set(`${r.uid}|${Number(r.date.slice(8, 10))}`, r); });
    if (!map.size) return;
    const rec = this.attendance.find(a => a.id === `${this.session}_${cls}_${grp}_${month}`) || { records: {}, auto: {} };
    const rows = new Set();
    table.querySelectorAll('td.att-cell').forEach(td => {
      const uid = td.dataset.uid, day = Number(td.dataset.day);
      const g = map.get(`${uid}|${day}`); if (!g) return;
      const stored = rec.records && rec.records[uid] ? rec.records[uid][day] : undefined;
      const wasAuto = !!(rec.auto && rec.auto[uid] && rec.auto[uid][day]);
      if (!(stored === undefined || stored === '' || wasAuto)) return;          // শিক্ষকের হাতে-দেওয়া মান অগ্রাধিকার পায়
      const val = this._gateValue(g); if (!val) return;
      td.textContent = val;
      td.className = `att-cell cursor-pointer text-center text-[11px] select-none att-auto ${colorFor(val)}`;
      td.dataset.auto = '1'; td.dataset.autoVal = val;
      td.title = `গেট স্ক্যান থেকে (স্বয়ংক্রিয়): IN ${g.inTime || '—'} / OUT ${g.outTime || '—'}${g.late ? ' • দেরি' : ''}${this._gateIsEarly(g) ? ' • আগে ছুটি' : ''}`;
      rows.add(td.closest('tr'));
    });
    rows.forEach(tr => this.recalcAttendanceRow(tr));
  };
  const origLoadGrid = App.loadAttendanceGrid;
  App.loadAttendanceGrid = function () {
    const r = origLoadGrid.apply(this, arguments);
    try { this._gateOverlayGrid(); } catch (e) { console.warn('gate overlay', e); }
    return r;
  };
  const origSaveGrid = App.saveAttendanceGrid;
  App.saveAttendanceGrid = async function () {
    const table = byId('att-table');
    const autoMap = {}; let hasAuto = false;
    if (table) table.querySelectorAll('td.att-cell[data-auto="1"]').forEach(td => {   // গেট থেকে আসা ও শিক্ষক যেটা বদলাননি
      if (td.textContent.trim() === td.dataset.autoVal) { (autoMap[td.dataset.uid] = autoMap[td.dataset.uid] || {})[td.dataset.day] = 1; hasAuto = true; }
    });
    const attId = `${this.session}_${(byId('att-class') || {}).value}_${(byId('att-group') || {}).value}_${(byId('att-month') || {}).value}`;
    const prevDirty = this._attDirty;
    this._attDirty = true;                                                // সফল সংরক্ষণে মূল ফাংশন এটি false করে — তা দিয়েই সাফল্য ধরা হয়
    const out = await origSaveGrid.apply(this, arguments);
    if (this._attDirty !== false) { this._attDirty = prevDirty; return out; }   // অনুমতি/যাচাইয়ে আটকে থাকলে কিছু করি না
    try {
      const rec = await this.db.get('attendance', attId);
      if (rec) {
        const same = hasAuto ? JSON.stringify(rec.auto || {}) === JSON.stringify(autoMap) : rec.auto === undefined;
        if (!same) {
          const upd = Object.assign({}, rec);
          if (hasAuto) upd.auto = autoMap; else delete upd.auto;
          await this.db.put('attendance', upd);
          this.attendance = await this.db.getAll('attendance');
          if (this.activeTab === 'attendance') this.loadAttendanceGrid();
        }
      }
    } catch (e) { console.warn('গেট-ঘরের চিহ্ন সংরক্ষণ', e); }
    return out;
  };

  /* ---------- বার্ষিক হাজিরার হিসাবেও গেটের ডাটা (ফাঁকা দিনে; শিক্ষকের সংরক্ষিত মান অগ্রাধিকার পায়) ---------- */
  const origYear = App.getStudentYearlyAttendance;
  App.getStudentYearlyAttendance = function (uid, cls, grp) {
    const base = origYear.apply(this, arguments);
    try {
      if (!this.gatelog.length || !base) return base;
      const year = String(this.session);
      const stored = new Map();
      this.attendance.forEach(a => {
        if (a.session !== this.session || a.cls !== cls || !(a.records && a.records[uid])) return;
        if (grp && grp !== 'ALL' && a.grp !== grp) return;
        Object.keys(a.records[uid]).forEach(d => { const v = a.records[uid][d]; if (v) stored.set(`${a.month}|${Number(d)}`, { v, auto: !!(a.auto && a.auto[uid] && a.auto[uid][d]) }); });
      });
      const out = Object.assign({}, base);
      const add = (v, sign) => {
        if (v === 'P') { out.working += sign; out.present += sign; }
        else if (v === 'A') { out.working += sign; out.absent += sign; }
        else if (v === 'L') { out.leave += sign; }
      };
      let touched = false;
      this.gatelog.forEach(r => {
        if (r.uid !== uid || r.session !== this.session || !r.date || !r.date.startsWith(year + '-')) return;
        const s = stored.get(`${r.date.slice(5, 7)}|${Number(r.date.slice(8, 10))}`);
        if (s && !s.auto) return;                                          // শিক্ষকের মান আছে → আগের হিসাবই
        if (s && s.auto) add(s.v, -1);                                     // আগে গেট থেকে জমা হওয়া মান বাদ দিয়ে এখনকার গেট-মান ধরা
        add(this._gateValue(r), +1); touched = true;
      });
      if (!touched) return base;
      out.rate = out.working > 0 ? ((out.present / out.working) * 100).toFixed(1) : '0.0';
      return out;
    } catch (e) { console.warn('বার্ষিক হাজিরা + গেট', e); return base; }
  };
})();

/* ==================== MODULE 15: QR-এ কোন তথ্য যাবে — চেক-মার্ক দিয়ে বাছা (ধাপ ২ক) ====================
 * - ছয়টি QR-তৈরির জায়গার (আইডি কার্ড, প্রবেশপত্র, মার্কশিট, প্রশংসাপত্র, টিসি, ফি রসিদ) কোড বদলানো হয়নি;
 *   generateQRDataURL বাইরে থেকে মুড়ে পেলোড নতুন করে সাজানো হয়। ডিফল্টে আগের পেলোড হুবহু একই (শুধু মার্কশিটে GPA/গ্রেড/মোট বন্ধ)।
 * - UID ("ID:" / রসিদে "STU=") ও ধরনের চিহ্ন সবসময় থাকে — পুরোনো ছাপা কার্ড ও গেট স্ক্যানার আগের মতো চেনে।
 * - সেটিং `users` স্টোরের '__qrcfg__' রেকর্ডে (শুধু অ্যাডমিন লেখে, সব ডিভাইসে সিঙ্ক হয়)।
 * - বেশি লম্বা হলে চুপচাপ না কেটে সতর্কতা দেয় এবং কম-গুরুত্বের তথ্য (শেষ থেকে) বাদ দিয়ে জায়গা করে।
 */
(function () {
  'use strict';
  const byId = (id) => document.getElementById(id);
  const SOFT = 110, HARD = 150;
  const KINDS = {
    idcard: { name: 'আইডি কার্ড', fixed: ['ID'], fields: [['N', 'নাম (ইংরেজি)', 1], ['C', 'শ্রেণী', 1], ['R', 'রোল', 1]] },
    admit: { name: 'প্রবেশপত্র', fixed: ['ID', 'ADMIT'], fields: [['EXAM', 'পরীক্ষা ও শিক্ষাবর্ষ', 1], ['N', 'নাম (ইংরেজি)', 1], ['C', 'শ্রেণী', 1], ['R', 'রোল', 1]] },
    result: { name: 'মার্কশিট (ফলাফল)', fixed: ['RESULT', 'ID'], fields: [['EIIN', 'EIIN', 1], ['Name', 'নাম (ইংরেজি)', 1], ['Class', 'শ্রেণী', 1], ['Roll', 'রোল', 1], ['Exam', 'পরীক্ষা ও শিক্ষাবর্ষ', 1], ['GPA', 'GPA', 0], ['Grade', 'গ্রেড', 0], ['Total', 'মোট নম্বর', 0]] },
    testimonial: { name: 'প্রশংসাপত্র', fixed: ['ID', 'TESTIMONIAL'], fields: [['N', 'নাম (ইংরেজি)', 1], ['C', 'শ্রেণী', 1], ['R', 'রোল', 1], ['GPA', 'GPA', 1], ['SL', 'সিরিয়াল নম্বর', 1], ['EIIN', 'EIIN', 1], ['VC', 'যাচাই-কোড', 1]] },
    tc: { name: 'ছাড়পত্র (টিসি)', fixed: ['ID', 'TC'], fields: [['N', 'নাম (ইংরেজি)', 1], ['C', 'শ্রেণী', 1], ['R', 'রোল', 1], ['SL', 'সিরিয়াল নম্বর', 1], ['EIIN', 'EIIN', 1], ['VC', 'যাচাই-কোড', 1]] },
    receipt: { name: 'ফি রসিদ', fixed: ['RCPT', 'STU'], fields: [['MON', 'মাস', 1], ['PAID', 'জমা', 1], ['DUE', 'বাকি', 1], ['DT', 'তারিখ', 1], ['EIIN', 'EIIN', 1]] }
  };
  // শিক্ষার্থীর রেকর্ড থেকে অতিরিক্ত (ডিফল্টে বন্ধ; QR ঘন হয় — ছাপার আগে নমুনা স্ক্যান করুন)
  const EXTRA = [['G', 'বিভাগ'], ['SES', 'শিক্ষাবর্ষ'], ['DOB', 'জন্মতারিখ'], ['BG', 'রক্তের গ্রুপ'], ['MOB', 'মোবাইল']];
  const ASCII = (v) => String(v == null ? '' : v).replace(/[|\r\n]/g, ' ').replace(/[^\x20-\x7E]/g, '').trim();

  const tokenKey = (kind, tok, idx) => {
    if (kind === 'admit' && idx === 2) return 'EXAM';
    const m = tok.match(/^([A-Za-z]+)[:=]/);
    return m ? m[1] : tok;                                                  // RESULT / ADMIT / TC / TESTIMONIAL
  };
  const detectKind = (t) => {
    if (/^RESULT\|/.test(t)) return 'result';
    if (/^RCPT:/.test(t)) return 'receipt';
    if (/^ID:[^|]+\|ADMIT\|/.test(t)) return 'admit';
    if (/^ID:[^|]+\|TESTIMONIAL\|/.test(t)) return 'testimonial';
    if (/^ID:[^|]+\|TC\|/.test(t)) return 'tc';
    if (/^ID:[^|\s]+\|N:/.test(t)) return 'idcard';
    return null;
  };

  Object.assign(App, {
    KINDS_QR: KINDS, QR_EXTRA: EXTRA, QR_SOFT: SOFT, QR_HARD: HARD,
    _qrCfgRec: null, _qrWarnAt: {},

    /** সংরক্ষিত বা ডিফল্ট সেটিং */
    qrCfg() {
      const r = this._qrCfgRec || {};
      const en = {};
      Object.keys(KINDS).forEach(k => {
        const have = r.en && Array.isArray(r.en[k]) ? r.en[k] : null;
        en[k] = have || KINDS[k].fields.filter(f => f[2]).map(f => f[0]);
      });
      const dev = Object.assign({ on: true, name: '', phone: '', mail: '', kinds: {} }, r.dev || {});
      return { en, dev };
    },
    _qrIsOn(cfg, kind, key) { return cfg.en[kind].includes(key); },

    /** পুরোনো পেলোড → সেটিং অনুযায়ী নতুন পেলোড (চেনা না গেলে অপরিবর্তিত) */
    qrRewrite(text, cfgArg, info) {
      const t = String(text || '');
      const kind = detectKind(t);
      if (!kind) return t;
      const cfg = cfgArg || this.qrCfg();
      const K = KINDS[kind];
      const toks = t.split('|');
      const uidM = t.match(/(?:ID:|STU=)([^|\s]+)/);
      const uid = uidM ? uidM[1] : '';
      const stu = (this.students || []).find(s => s.uid === uid && s.session === this.session) || (this.students || []).find(s => s.uid === uid) || null;
      const kept = [];                                                      // {tok, opt, label}
      toks.forEach((tok, i) => {
        const key = tokenKey(kind, tok, i);
        const fld = K.fields.find(f => f[0] === key);
        if (K.fixed.includes(key) || !fld) kept.push({ tok, opt: false, label: key });
        else if (this._qrIsOn(cfg, kind, key)) kept.push({ tok, opt: true, label: fld[1] });
      });
      if (stu) EXTRA.forEach(([k, label]) => {
        if (!this._qrIsOn(cfg, kind, k)) return;
        const v = ASCII(k === 'G' ? stu.group : k === 'SES' ? stu.session : k === 'DOB' ? stu.dob : k === 'BG' ? stu.blood : stu.mobile);
        if (v) kept.push({ tok: `${k}:${v}`, opt: true, label });
      });
      const d = cfg.dev;
      if (d.on && d.kinds[kind] !== false) {
        const v = [ASCII(d.name), ASCII(d.phone), ASCII(d.mail)].filter(Boolean).join(',');
        if (v) kept.push({ tok: 'DEV:' + v, opt: true, label: 'ডেভেলপারের তথ্য' });
      }
      const join = () => kept.map(x => x.tok).join('|');
      const dropped = [];
      while (join().length > HARD) {                                       // জায়গা না হলে শেষ থেকে ঐচ্ছিক তথ্য বাদ — চুপচাপ নয়, সতর্কতাসহ
        let i = kept.length - 1; while (i >= 0 && !kept[i].opt) i--;
        if (i < 0) break;
        dropped.push(kept[i].label); kept.splice(i, 1);
      }
      const out = join();
      if (info) info.dropped = dropped; else this._qrNote(kind, out.length, dropped);
      return out;
    },
    _qrNote(kind, len, dropped) {
      if (!(dropped.length || len > SOFT)) return;
      const now = Date.now();
      if (this._qrWarnAt[kind] && now - this._qrWarnAt[kind] < 8000) return;
      this._qrWarnAt[kind] = now;
      const nm = KINDS[kind].name;
      if (dropped.length) this.toast(`${nm}-এর QR-এ জায়গা কম (সীমা ${HARD} অক্ষর) — বাদ পড়েছে: ${dropped.join(', ')}। QR সেটিং থেকে অপ্রয়োজনীয় তথ্য বন্ধ করুন।`, 'warn');
      else this.toast(`${nm}-এর QR ঘন (${len} অক্ষর) — ছোট কার্ডে স্ক্যান কঠিন হতে পারে। বড় ব্যাচ ছাপার আগে নমুনা কার্ড স্ক্যান করে দেখুন।`, 'warn');
    },

    /* ---------- সেটিং-কার্ড (ড্যাশবোর্ডে, শুধু settings-অনুমতিওয়ালা/অ্যাডমিন) ---------- */
    _qiDraft: null,
    renderQrInfo() {
      const box = byId('qr-info-body'); if (!box) return;
      const card = byId('qr-info-card');
      if (card) card.classList.toggle('role-hidden', !this.can('settings'));
      if (!this.can('settings')) return;
      if (card && card.contains(document.activeElement) && this._qiDraft) return;   // লেখার সময় রিসেট নয়
      this._qiDraft = JSON.parse(JSON.stringify(this.qrCfg()));
      this._qiPaint();
    },
    _qiSample(kind) {
      const s = (this.students || []).find(x => x.session === this.session) || { uid: '2610001', nameEn: 'Sample Student', cls: '6', roll: 1, group: 'General', session: this.session, dob: '2013-05-10', blood: 'A+', mobile: '01712345678' };
      const eiin = (this.settings && this.settings.eiin) || '123456';
      return {
        idcard: `ID:${s.uid}|N:${s.nameEn}|C:${s.cls}|R:${s.roll}`,
        admit: `ID:${s.uid}|ADMIT|Half-Yearly-${this.session}|N:${s.nameEn}|C:${s.cls}|R:${s.roll}`,
        result: `RESULT|EIIN:${eiin}|ID:${s.uid}|Name:${s.nameEn}|Class:${s.cls}|Roll:${s.roll}|Exam:Half-Yearly-${this.session}|GPA:4.50|Grade:A|Total:520`,
        testimonial: `ID:${s.uid}|TESTIMONIAL|N:${s.nameEn}|C:${s.cls}|R:${s.roll}|GPA:4.50|SL:101|EIIN:${eiin}|VC:AB12CD`,
        tc: `ID:${s.uid}|TC|N:${s.nameEn}|C:${s.cls}|R:${s.roll}|SL:102|EIIN:${eiin}|VC:EF34GH`,
        receipt: `RCPT:R-1001|STU=${s.uid}|MON=03|PAID=500|DUE=0|DT=2026-03-02|EIIN=${eiin}`
      }[kind];
    },
    _qiPaint() {
      const box = byId('qr-info-body'); const D = this._qiDraft; if (!box || !D) return;
      const chip = (len, dropped) => `<span class="px-2 py-0.5 rounded font-bold ${dropped ? 'bg-rose-100 text-rose-800' : len > SOFT ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}">${len} অক্ষর${dropped ? ` • ${dropped} তথ্য বাদ পড়বে` : len > SOFT ? ' • ঘন' : ' • ঠিক আছে'}</span>`;
      const quiet = this.toast; this.toast = () => {};                          // প্রিভিউ আঁকার সময় সতর্কতা-টোস্ট নয়
      let html = '';
      try {
        Object.keys(KINDS).forEach(k => {
          const K = KINDS[k];
          const info = {};
          const after = this.qrRewrite(this._qiSample(k), D, info);
          html += `<div class="rounded-xl border border-slate-200 dark:border-slate-700 p-3 space-y-1.5">
            <div class="flex flex-wrap items-center justify-between gap-2"><b class="text-sm">${K.name}</b><span class="text-[11px]">${chip(after.length, (info.dropped || []).length)}</span></div>
            <div class="flex flex-wrap gap-x-3 gap-y-1 text-[12px]">
              <label class="opacity-70"><input type="checkbox" checked disabled /> UID${K.fixed.length > 1 ? ' + ধরন' : ''} (সবসময়)</label>
              ${K.fields.map(f => `<label><input type="checkbox" ${D.en[k].includes(f[0]) ? 'checked' : ''} onchange="App._qiSet('${k}','${f[0]}',this.checked)" /> ${this.esc(f[1])}</label>`).join('')}
              ${EXTRA.map(e => `<label class="text-sky-700 dark:text-sky-300"><input type="checkbox" ${D.en[k].includes(e[0]) ? 'checked' : ''} onchange="App._qiSet('${k}','${e[0]}',this.checked)" /> ${this.esc(e[1])}</label>`).join('')}
              <label class="text-violet-700 dark:text-violet-300"><input type="checkbox" ${D.dev.kinds[k] !== false ? 'checked' : ''} onchange="App._qiDevKind('${k}',this.checked)" /> ডেভেলপারের তথ্য</label>
            </div>
            <div class="font-mono text-[11px] break-all text-slate-500 dark:text-slate-400">${this.esc(after)}</div></div>`;
        });
      } finally { this.toast = quiet; }
      box.innerHTML = `
        <div class="rounded-xl border border-violet-300 dark:border-violet-700 p-3 space-y-2">
          <label class="flex items-center gap-2 text-sm font-bold"><input type="checkbox" ${D.dev.on ? 'checked' : ''} onchange="App._qiDev('on',this.checked)" /> ডেভেলপারের তথ্য QR-এ যুক্ত করুন (বন্ধ করলে কোনো QR-এ যাবে না)</label>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
            <input class="modern-input" placeholder="নাম (ইংরেজিতে)" value="${this.esc(D.dev.name)}" oninput="App._qiDev('name',this.value)" />
            <input class="modern-input" placeholder="ফোন" value="${this.esc(D.dev.phone)}" oninput="App._qiDev('phone',this.value)" />
            <input class="modern-input" placeholder="ইমেইল / ওয়েবসাইট" value="${this.esc(D.dev.mail)}" oninput="App._qiDev('mail',this.value)" />
          </div>
          <div class="text-[11px] text-slate-500">QR-এর ভেতরে শুধু ইংরেজি/ASCII অক্ষর যায় (বাংলা বাদ পড়ে)।</div>
        </div>${html}`;
    },
    _qiSet(kind, key, on) {
      const a = this._qiDraft.en[kind]; const i = a.indexOf(key);
      if (on && i < 0) a.push(key); if (!on && i >= 0) a.splice(i, 1);
      this._qiPaint();
    },
    _qiDev(field, val) { this._qiDraft.dev[field] = val; if (field === 'on') this._qiPaint(); else this._qiPreviewOnly(); },
    _qiDevKind(kind, on) { this._qiDraft.dev.kinds[kind] = !!on; this._qiPaint(); },
    _qiPreviewOnly() {                                                       // টাইপ করার সময় ফোকাস না হারিয়ে শুধু প্রিভিউ লাইন হালনাগাদ
      const quiet = this.toast; this.toast = () => {};
      try {
        const lines = document.querySelectorAll('#qr-info-body .font-mono');
        Object.keys(KINDS).forEach((k, i) => { if (lines[i]) lines[i].textContent = this.qrRewrite(this._qiSample(k), this._qiDraft, {}); });
      } finally { this.toast = quiet; }
    },
    async saveQrInfo() {
      const D = this._qiDraft; if (!D) return;
      const rec = { email: '__qrcfg__', en: D.en, dev: { on: !!D.dev.on, name: ASCII(D.dev.name), phone: ASCII(D.dev.phone), mail: ASCII(D.dev.mail), kinds: D.dev.kinds }, updatedAt: Date.now(), updatedBy: this.authInfo ? this.authInfo.email : '' };
      await this.db.put('users', rec);
      this._qrCfgRec = rec;
      this.users = await this.db.getAll('users');
      this.toast('QR-এর তথ্য-সেটিং সংরক্ষিত ও সিঙ্ক হয়েছে। এরপর যা ছাপবেন তাতে প্রযোজ্য — আগে ছাপা কার্ড আগের মতোই স্ক্যান হবে।');
      this.logAudit('সেটিংস', 'QR-এর তথ্য-সেটিং', Object.keys(KINDS).map(k => `${KINDS[k].name}: ${D.en[k].length}টি`).join('; ') + (rec.dev.on ? '; ডেভেলপার তথ্য চালু' : '; ডেভেলপার তথ্য বন্ধ'));
      this._qiDraft = null; this.renderQrInfo();
    },
    async resetQrInfo() {
      if (!(await this.confirmBox('QR-এর তথ্য-সেটিং ডিফল্টে ফেরানো হবে (ডেভেলপারের তথ্যও মুছবে)। নিশ্চিত?', { title: 'ডিফল্টে ফেরান', icon: '↩', confirmText: 'হ্যাঁ, ফেরান' }))) return;
      await this.db.delete('users', '__qrcfg__');
      this._qrCfgRec = null; this.users = await this.db.getAll('users');
      this.logAudit('সেটিংস', 'QR-এর তথ্য-সেটিং ডিফল্টে ফেরানো', '');
      this._qiDraft = null; this.renderQrInfo();
    }
  });

  App._guardMethod('saveQrInfo', { keys: ['settings'], module: 'সেটিংস', action: 'QR-এর তথ্য-সেটিং', noLog: true });
  App._guardMethod('resetQrInfo', { keys: ['settings'], module: 'সেটিংস', action: 'QR-সেটিং ডিফল্টে', noLog: true });

  // ছয়টি জায়গার generateQRDataURL — পেলোড সেটিং অনুযায়ী সাজিয়ে মূল ফাংশনে পাঠানো
  const origGen = App.generateQRDataURL;
  App.generateQRDataURL = function (text, size) {
    let t = text;
    try { t = this.qrRewrite(text); } catch (e) { console.warn('QR-সেটিং', e); t = text; }
    return origGen.call(this, t, size);
  };
  const origLoad = App.loadAllFromDB;
  App.loadAllFromDB = async function () {
    await origLoad.apply(this, arguments);
    this._qrCfgRec = (this.users || []).find(u => u && u.email === '__qrcfg__') || null;
  };
  const origRoles = App.applyRoles;
  App.applyRoles = function () {
    const r = origRoles.apply(this, arguments);
    const c = byId('qr-info-card'); if (c) c.classList.toggle('role-hidden', !this.can('settings'));
    return r;
  };
  const origSync = App.syncAllUI;
  App.syncAllUI = function () {
    origSync.apply(this, arguments);
    if (this.activeTab === 'dashboard') this.renderQrInfo();
  };
  const origSwitch = App.switchTab;
  App.switchTab = function (t) { const r = origSwitch.apply(this, arguments); if (this.activeTab === 'dashboard') this.renderQrInfo(); return r; };
})();

/* ==================== MODULE 16: নিরাপদ রিস্টোর + ছবির Drive-সিঙ্ক (ধাপ ৩) ====================
 * - রিস্টোর: (১) ব্যাকআপে কত শিক্ষার্থী/নম্বর/হাজিরা তার প্রিভিউ, (২) নিশ্চিত করলে বর্তমান ডাটার স্বয়ংক্রিয় ব্যাকআপ ডাউনলোড,
 *   (৩) মূল রিস্টোর (আগের কোড অপরিবর্তিত), (৪) ভুল হলে "আগের অবস্থায় ফেরান"।
 * - ছবি: Drive-এর StudentPhotos ফোল্ডারে আলাদা JPEG (secure-login.js-এর Photos)। ছবি সংরক্ষণের পরে পেছনে আপলোড, ব্যর্থ হলে পরে আবার।
 */
(function () {
  'use strict';
  const byId = (id) => document.getElementById(id);
  const stamp = () => { const d = new Date(), p = n => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}_${p(d.getHours())}-${p(d.getMinutes())}-${p(d.getSeconds())}`; };

  Object.assign(App, {
    _preRestore: null,
    _downloadJson(name, obj) {
      const blob = new Blob([typeof obj === 'string' ? obj : JSON.stringify(obj)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = name; a.style.display = 'none';
      document.body.appendChild(a); a.click();
      setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
    },
    async _restorePreviewText(file, data) {
      const cnt = async (store) => { const a = await this.db.getAll(store); return store === 'gatelog' ? a.filter(r => r.id !== '__config__').length : a.length; };
      const rows = [['students', 'শিক্ষার্থী'], ['marks', 'নম্বরের রেকর্ড'], ['attendance', 'মাসিক হাজিরা রেকর্ড'], ['gatelog', 'গেট হাজিরা রেকর্ড'], ['fees', 'ফি রেকর্ড'], ['subjects', 'বিষয়']];
      let fewer = false;
      const lines = [];
      for (const [k, label] of rows) {
        const now = await cnt(k);
        const has = Array.isArray(data[k]);
        const inBk = has ? (k === 'gatelog' ? data[k].filter(r => r.id !== '__config__').length : data[k].length) : null;
        if (has && ['students', 'marks', 'attendance'].includes(k) && inBk < now) fewer = true;
        lines.push(`${label}: এখন ${this.bnNum(now)} → ব্যাকআপে ${has ? this.bnNum(inBk) : 'নেই (অপরিবর্তিত থাকবে)'}`);
      }
      const when = data.meta && (data.meta.exportedAt || data.meta.date);
      let whenTxt = '';
      try { whenTxt = when ? new Date(when).toLocaleString('bn-BD') : ''; } catch (e) { whenTxt = String(when || ''); }
      return `ফাইল: ${file.name}${whenTxt ? '\nব্যাকআপ তৈরি: ' + whenTxt : ''}\n\n${lines.join('\n')}\n\n` +
        (fewer ? '⚠ সতর্কতা: ব্যাকআপে এখনকার চেয়ে কম শিক্ষার্থী/নম্বর/হাজিরা আছে — ফাইলটি পুরোনো হতে পারে। রিস্টোর করলে এখনকার নতুন ডাটা বদলে যাবে।\n\n' : '') +
        'নিশ্চিত করলে আগে বর্তমান ডাটার একটি ব্যাকআপ ফাইল স্বয়ংক্রিয়ভাবে ডাউনলোড হবে (ভুল হলে ফেরানো যাবে), তারপর রিস্টোর শুরু হবে।';
    },
    async _runRestore(inner, event) {
      const realConfirm = this.confirmBox, realToast = this.toast;
      let settle; const done = new Promise(r => { settle = r; });
      this.confirmBox = async () => true;                                    // মূল ফাংশনের নিজস্ব প্রশ্ন বাদ — প্রিভিউতে আগেই নিশ্চিত হয়েছে
      this.toast = (m, t) => { realToast.call(this, m, t); const s = String(m).normalize('NFC'); if (/রিস্টোর ও সিঙ্ক/.test(s)) settle(true); else if (/ফাইলটি সঠিক/.test(s)) settle(false); };   // NFC: মূল বার্তার 'য়' (একক কোড-পয়েন্ট) ও এই রেগেক্স একই রূপে মেলাতে
      const timer = setTimeout(() => settle(false), 180000);
      try { await inner.call(this, event); } catch (e) { settle(false); } finally { this.confirmBox = realConfirm; }
      const ok = await done;
      clearTimeout(timer); this.toast = realToast;
      return ok;
    },
    _showUndoBar() {
      let bar = byId('undo-restore-bar'); if (bar) bar.remove();
      if (!this._preRestore) return;
      bar = document.createElement('div');
      bar.id = 'undo-restore-bar'; bar.className = 'no-print';
      bar.style.cssText = 'position:fixed;left:12px;bottom:70px;z-index:2147482000;max-width:360px;background:#0f172a;color:#fff;border-radius:14px;padding:10px 12px;box-shadow:0 12px 30px -10px rgba(0,0,0,.5);font-size:12px;line-height:1.5';
      bar.innerHTML = `<div style="font-weight:800">✔ রিস্টোর হয়েছে</div><div>ভুল হলে ১০ মিনিটের মধ্যে আগের অবস্থায় ফেরান। আগের ডাটার ফাইলও ডাউনলোড হয়েছে: <span style="font-family:monospace">${this.esc(this._preRestore.name)}</span></div>
        <div style="margin-top:6px;display:flex;gap:8px"><button type="button" id="undo-restore-btn" style="background:#f59e0b;color:#111;font-weight:800;border-radius:9px;padding:5px 10px">↩ আগের অবস্থায় ফেরান</button><button type="button" id="undo-restore-x" style="border:1px solid #64748b;border-radius:9px;padding:5px 10px">বন্ধ</button></div>`;
      document.body.appendChild(bar);
      byId('undo-restore-btn').onclick = () => this.undoLastRestore();
      byId('undo-restore-x').onclick = () => bar.remove();
      setTimeout(() => { if (bar.parentNode) bar.remove(); }, 600000);
    },
    async undoLastRestore() {
      const p = this._preRestore;
      if (!p) return this.toast('ফেরানোর মতো আগের অবস্থা সংরক্ষিত নেই।', 'warn');
      if (!(await this.confirmBox('রিস্টোরের আগের ডাটা ফিরিয়ে আনা হবে — এখনকার (রিস্টোর-করা) ডাটা বদলে যাবে। নিশ্চিত?', { title: 'আগের অবস্থায় ফেরান', icon: '↩', danger: true, confirmText: 'হ্যাঁ, ফেরান' }))) return;
      const f = new File([p.json], 'undo-restore.json', { type: 'application/json' });
      const ok = await this._runRestore(this._innerRestore, { target: { files: [f], value: '' } });
      if (ok) { const bar = byId('undo-restore-bar'); if (bar) bar.remove(); this._preRestore = null; this.logAudit('ব্যাকআপ', 'রিস্টোর ফেরানো', 'আগের অবস্থায় ফেরানো হয়েছে'); }
    },

    /* ---------- ছবি: Drive-সিঙ্কের কার্ড ---------- */
    renderPhotoSync() {
      const card = byId('photo-sync-card'); if (!card) return;
      card.classList.toggle('role-hidden', !this.can('edit:students'));
      const box = byId('photo-sync-status'); if (!box || !this.can('edit:students')) return;
      const P = this.drivePhotos;
      if (!P) { box.textContent = 'Drive সংযোগ নেই — লগইনসহ চালালে ছবি Drive-এ জমা হবে।'; return; }
      const total = (this.students || []).filter(s => P.isReal(s.photo)).length;
      const pend = P.pending().length;
      box.innerHTML = `আসল ছবি: <b>${this.bnNum(total)}</b>টি • Drive-এ জমা-বাকি: <b class="${pend ? 'text-amber-600' : 'text-emerald-600'}">${this.bnNum(pend)}</b>টি • আসল ছবি নেই (প্লেসহোল্ডার): <b>${this.bnNum(P.placeholders())}</b> জন`;
    },
    _photoProg(txt) { const e = byId('photo-sync-progress'); if (e) e.textContent = txt || ''; },
    async photoUploadAll() {
      const P = this.drivePhotos;
      if (!P) return this.toast('Drive সংযোগ নেই — লগইনসহ চালান।', 'error');
      const r = await P.syncPending({ force: true, onProgress: (i, n) => this._photoProg(`আপলোড হচ্ছে… ${this.bnNum(i)}/${this.bnNum(n)}`) });
      this._photoProg('');
      if (r.offline) return this.toast('ইন্টারনেট/Drive সংযোগ নেই — পরে আবার চেষ্টা করুন। ছবি হারায়নি।', 'warn');
      if (r.busy) return this.toast('আপলোড চলছে — একটু অপেক্ষা করুন।', 'warn');
      this.toast(`ছবি: ${this.bnNum(r.uploaded)}টি Drive-এ তোলা হয়েছে, ${this.bnNum(r.already)}টি আগেই ছিল${r.failed ? `, ${this.bnNum(r.failed)}টি ব্যর্থ (পরে আবার চেষ্টা হবে)` : ''}। প্লেসহোল্ডার (আসল ছবি নেই): ${this.bnNum(r.placeholders)} জন — এগুলো আপলোড হয়নি।`, r.failed ? 'warn' : undefined);
      this.logAudit('শিক্ষার্থী', 'সব ছবি Drive-এ আপলোড', `আপলোড ${r.uploaded}, আগেই ${r.already}, ব্যর্থ ${r.failed}`);
      this.renderPhotoSync();
    },
    async photoRestoreAll() {
      const P = this.drivePhotos;
      if (!P) return this.toast('Drive সংযোগ নেই — লগইনসহ চালান।', 'error');
      const r = await P.restoreMissing({ onProgress: (i, n) => this._photoProg(`ছবি নামছে… ${this.bnNum(i)}/${this.bnNum(n)}`) });
      this._photoProg('');
      if (r.offline) return this.toast('ইন্টারনেট/Drive সংযোগ নেই — পরে আবার চেষ্টা করুন।', 'warn');
      if (r.busy) return this.toast('অন্য একটি কাজ চলছে — একটু অপেক্ষা করুন।', 'warn');
      this.toast(r.need ? `Drive থেকে ${this.bnNum(r.restored)}টি ছবি ফিরেছে; ${this.bnNum(r.notFound)}টি Drive-এ পাওয়া যায়নি${r.failed ? `, ${this.bnNum(r.failed)}টি ব্যর্থ` : ''}।` : 'সবার আসল ছবি আছে — নামানোর কিছু নেই।');
      this.logAudit('শিক্ষার্থী', 'Drive থেকে ছবি ফেরানো', `ফিরেছে ${r.restored || 0}`);
      this.renderPhotoSync();
    }
  });
  App._guardMethod('photoUploadAll', { keys: ['edit:students'], module: 'শিক্ষার্থী', action: 'ছবি Drive-এ', noLog: true });
  App._guardMethod('photoRestoreAll', { keys: ['edit:students'], module: 'শিক্ষার্থী', action: 'Drive থেকে ছবি', noLog: true });

  /* ---------- নিরাপদ রিস্টোর: মূল (গার্ডেড) importFullBackup মোড়ানো ---------- */
  const inner = App.importFullBackup;
  App._innerRestore = inner;
  App.importFullBackup = async function (event) {
    const input = event && event.target;
    const file = input && input.files && input.files[0];
    if (!file) return inner.call(this, event);
    if (this.authInfo && !this.isOwner(this.authInfo.email) && !this.can('restore')) return inner.call(this, event);   // গার্ড নিজে বার্তা দেবে
    let data;
    try {
      data = JSON.parse(await file.text());
      if (!data || typeof data !== 'object' || !data.meta || data.meta.app !== 'SchoolERP_BD_v5') throw new Error('format');
    } catch (e) { try { input.value = ''; } catch (_) { /* ignore */ } return this.toast('ব্যাকআপ ফাইলটি সঠিক নয়!', 'error'); }
    const text = await this._restorePreviewText(file, data);
    const p = this.confirmBox(text, { title: 'ব্যাকআপ রিস্টোর — প্রিভিউ', icon: '💾', danger: true, confirmText: 'ব্যাকআপ নিয়ে রিস্টোর করুন' });
    const m = document.querySelector('.sd-overlay .sd-msg'); if (m) m.style.whiteSpace = 'pre-line';
    if (!(await p)) { try { input.value = ''; } catch (_) { /* ignore */ } return; }
    try {
      const pre = await this.buildBackupPayload();
      const name = `AutoBackup_BeforeRestore_${stamp()}.json`;
      this._preRestore = { json: JSON.stringify(pre), at: Date.now(), name };
      this._downloadJson(name, this._preRestore.json);
    } catch (e) {
      this._preRestore = null;
      if (!(await this.confirmBox('বর্তমান ডাটার স্বয়ংক্রিয় ব্যাকআপ নেওয়া যায়নি। তবুও রিস্টোর করবেন? (ভুল হলে ফেরানো যাবে না)', { title: 'ব্যাকআপ ব্যর্থ', icon: '⚠️', danger: true, confirmText: 'তবুও রিস্টোর' }))) return;
    }
    const ok = await this._runRestore(inner, event);
    if (ok) {
      this._showUndoBar();
      if (this.drivePhotos) this.drivePhotos.restoreMissing().then(() => this.renderPhotoSync()).catch(() => { /* ছবি পরে */ });
    }
  };

  /* ---------- ছবি সংরক্ষণের পরে পেছনে আপলোড, নেট ফিরলে ও নির্দিষ্ট বিরতিতে আবার ---------- */
  const origSave = App.saveStudent;
  App.saveStudent = async function () {
    const r = await origSave.apply(this, arguments);
    if (this.drivePhotos) this.drivePhotos.kick();
    return r;
  };
  window.addEventListener('online', () => { if (App.drivePhotos) App.drivePhotos.kick(); });
  setInterval(() => { if (App.drivePhotos && App.authInfo) App.drivePhotos.kick(); }, 120000);
  const origSync = App.syncAllUI;
  App.syncAllUI = function () { origSync.apply(this, arguments); if (this.activeTab === 'dashboard') this.renderPhotoSync(); };
  const origSw = App.switchTab;
  App.switchTab = function (t) { const r = origSw.apply(this, arguments); if (this.activeTab === 'dashboard') this.renderPhotoSync(); return r; };
  const origRoles = App.applyRoles;
  App.applyRoles = function () { const r = origRoles.apply(this, arguments); const c = byId('photo-sync-card'); if (c) c.classList.toggle('role-hidden', !this.can('edit:students')); return r; };
})();

/* ==================== MODULE 17: নম্বর ও হাজিরা লক (ধাপ ১-র ঐচ্ছিক ১.৯) ====================
 * - অ্যাডমিন পরীক্ষা-ভিত্তিক নম্বর লক ও মাস-ভিত্তিক হাজিরা লক দিতে পারেন। লক হলে শুধু অ্যাডমিন (ও মালিক) বদলাতে পারেন।
 * - সেটিং `users` স্টোরের '__locks__' রেকর্ডে (শুধু অ্যাডমিন লেখে, সব ডিভাইসে সিঙ্ক হয়)।
 * - আটকানো হয় ডাটাবেস-স্তরে (_dbGate) — তাই বাল্ক/একক/দ্রুত/Excel সব পথে এবং কনসোল থেকেও।
 */
(function () {
  'use strict';
  const byId = (id) => document.getElementById(id);
  const MONTHS = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'];
  const MONTH_BN = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];

  Object.assign(App, {
    _locksRec: null,
    isMarksLocked(session, exam) { const L = this._locksRec; return !!(L && L.marks && L.marks[`${session}|${exam}`]); },
    isAttLocked(session, month) { const L = this._locksRec; return !!(L && L.att && L.att[`${session}|${month}`]); },
    /** DB-গেট থেকে ডাকা: লক হলে বার্তা, নইলে '' */
    _lockCheck(store, op, arg) {
      const L = this._locksRec; if (!L) return '';
      const m = L.marks || {}, a = L.att || {};
      if (op === 'clear') {
        const any = Object.values(store === 'marks' ? m : a).some(Boolean);
        return any ? 'লক করা ডাটা আছে — শুধু অ্যাডমিন সব মুছতে পারেন।' : '';
      }
      const items = op === 'bulkPut' ? (arg || []) : [arg];
      for (const it of items) {
        if (store === 'marks') {
          let ses, ex;
          if (op === 'delete') { const p = String(it || '').split('_'); ses = p[0]; ex = p.slice(1, -2).join('_'); } else { ses = it && it.session; ex = it && it.exam; }
          if (m[`${ses}|${ex}`]) return `"${ex}" পরীক্ষার নম্বর লক করা আছে — শুধু অ্যাডমিন বদলাতে পারেন।`;
        } else if (op !== 'delete' && it && a[`${it.session}|${it.month}`]) {
          return `${MONTH_BN[Number(it.month) - 1] || it.month} মাসের হাজিরা লক করা আছে — শুধু অ্যাডমিন বদলাতে পারেন।`;
        }
      }
      return '';
    },
    async toggleLock(kind, key, on) {
      if (!this.isAdmin()) return this.toast('লক শুধু অ্যাডমিন বদলাতে পারেন।', 'error');
      const cur = this._locksRec || { email: '__locks__', marks: {}, att: {} };
      const rec = { email: '__locks__', marks: { ...(cur.marks || {}) }, att: { ...(cur.att || {}) }, updatedAt: Date.now(), updatedBy: this.authInfo ? this.authInfo.email : '' };
      const bucket = kind === 'marks' ? rec.marks : rec.att;
      if (on) bucket[key] = true; else delete bucket[key];
      await this.db.put('users', rec);
      this._locksRec = rec; this.users = await this.db.getAll('users');
      const [ses, name] = key.split('|');
      this.logAudit('লক', on ? 'লক দেওয়া' : 'লক খোলা', `${kind === 'marks' ? 'নম্বর — পরীক্ষা ' + name : 'হাজিরা — ' + (MONTH_BN[Number(name) - 1] || name)} (${ses})`);
      this.renderLocks();
    },
    renderLocks() {
      const box = byId('lock-body'); if (!box) return;
      if (!this.isAdmin()) { box.innerHTML = ''; return; }
      const exams = new Set();
      const sel = byId('mk-exam'); if (sel) Array.from(sel.options).forEach(o => { if (o.value) exams.add(o.value); });
      (this.marks || []).forEach(m => { if (m.session === this.session && m.exam) exams.add(m.exam); });
      Object.keys((this._locksRec && this._locksRec.marks) || {}).forEach(k => { if (k.startsWith(this.session + '|')) exams.add(k.split('|')[1]); });
      const ses = this.session;
      box.innerHTML = `<div><div class="text-xs font-extrabold mb-1">নম্বর লক — পরীক্ষা (${this.esc(ses)})</div><div class="flex flex-wrap gap-2">${
        Array.from(exams).map(e => `<label class="px-2.5 py-1 rounded-lg border text-xs font-bold cursor-pointer ${this.isMarksLocked(ses, e) ? 'bg-rose-100 border-rose-300 text-rose-800' : 'border-slate-300 dark:border-slate-600'}"><input type="checkbox" class="mr-1" ${this.isMarksLocked(ses, e) ? 'checked' : ''} onchange="App.toggleLock('marks', ${this.esc(JSON.stringify(ses + '|' + e))}, this.checked)" />${this.isMarksLocked(ses, e) ? '🔒' : '🔓'} ${this.esc(e)}</label>`).join('') || '<span class="text-xs text-slate-400">কোনো পরীক্ষা নেই</span>'}</div></div>
        <div><div class="text-xs font-extrabold mb-1">হাজিরা লক — মাস (${this.esc(ses)})</div><div class="flex flex-wrap gap-2">${
        MONTHS.map((mm, i) => `<label class="px-2.5 py-1 rounded-lg border text-xs font-bold cursor-pointer ${this.isAttLocked(ses, mm) ? 'bg-rose-100 border-rose-300 text-rose-800' : 'border-slate-300 dark:border-slate-600'}"><input type="checkbox" class="mr-1" ${this.isAttLocked(ses, mm) ? 'checked' : ''} onchange="App.toggleLock('att', '${ses}|${mm}', this.checked)" />${this.isAttLocked(ses, mm) ? '🔒' : '🔓'} ${MONTH_BN[i]}</label>`).join('')}</div></div>`;
    },
    /** শিক্ষকের কাছে "লক করা আছে" বার্তা (অ্যাডমিন বাদে) */
    _lockBanner(anchorId, hostBeforeId, locked, text) {
      const old = byId(anchorId); if (old) old.remove();
      if (!locked || this.isAdmin()) return;
      const host = byId(hostBeforeId); if (!host) return;
      host.insertAdjacentHTML('beforebegin', `<div id="${anchorId}" class="no-print mb-2 rounded-xl bg-rose-100 border border-rose-300 text-rose-800 text-xs font-bold p-2.5">🔒 ${this.esc(text)}</div>`);
    }
  });

  // লোড: __locks__ রেকর্ড
  const origLoad = App.loadAllFromDB;
  App.loadAllFromDB = async function () {
    await origLoad.apply(this, arguments);
    this._locksRec = (this.users || []).find(u => u && u.email === '__locks__') || null;
  };
  // হাজিরা গ্রিড ও নম্বর-এন্ট্রিতে লক-বার্তা
  const origGrid = App.loadAttendanceGrid;
  App.loadAttendanceGrid = function () {
    const r = origGrid.apply(this, arguments);
    const mm = (byId('att-month') || {}).value;
    this._lockBanner('lock-banner-att', 'att-table', this.isAttLocked(this.session, mm), `এই মাসের হাজিরা লক করা আছে — শুধু অ্যাডমিন বদলাতে পারেন।`);
    return r;
  };
  const origMk = App.refreshMarkEntryView;
  if (typeof origMk === 'function') {
    App.refreshMarkEntryView = function () {
      const r = origMk.apply(this, arguments);
      const ex = (byId('mk-exam') || {}).value;
      this._lockBanner('lock-banner-mk', 'bulk-mark-table', this.isMarksLocked(this.session, ex), `"${ex}" পরীক্ষার নম্বর লক করা আছে — শুধু অ্যাডমিন বদলাতে পারেন।`);
      return r;
    };
  }
  const origUsers = App.renderUsersPage;
  App.renderUsersPage = function () { const r = origUsers.apply(this, arguments); this.renderLocks(); return r; };
})();

/* ==================== MODULE 18: ঐচ্ছিক সুবিধা (ধাপ ৪) ====================
 * ১) অভিভাবককে WhatsApp বার্তা (গেটের "এখনো আসেনি / আগে ছুটি / দেরি" তালিকায়) — wa.me লিংক, বার্তার ছাঁচ গেট-সেটিংয়ে বদলানো যায়।
 * ২) ফলাফল বিশ্লেষণ (ফলাফল ট্যাবে): বিষয়ভিত্তিক পাসের হার, GPA বিভাজন, দুর্বল শিক্ষার্থীর তালিকা, মাসভিত্তিক হাজিরার প্রবণতার চার্ট।
 * ৩) প্রিন্টের বদলে সরাসরি PDF ডাউনলোড (হেডারের "প্রিন্ট/PDF" সুইচ; ডিফল্টে বন্ধ — আগের প্রিন্ট অপরিবর্তিত)।
 */
(function () {
  'use strict';
  const byId = (id) => document.getElementById(id);
  const PDF_URL = 'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js';
  const DEF_WA = 'প্রিয় অভিভাবক, আপনার সন্তান {নাম} ({শ্রেণী}, রোল {রোল}) {তারিখ} তারিখে {অবস্থা}। — {স্কুল}';

  Object.assign(App, {
    DEF_WA,
    /* ---------- ১) WhatsApp ---------- */
    /** বাংলাদেশের নম্বর → wa.me-এর আন্তর্জাতিক রূপ (৮৮০১XXXXXXXXX); চেনা না গেলে '' */
    waPhone(raw) {
      let d = String(raw || '').replace(/[^\d]/g, '');
      if (!d) return '';
      if (d.startsWith('00')) d = d.slice(2);
      if (d.startsWith('880') && d.length === 13) return d;
      if (d.startsWith('01') && d.length === 11) return '88' + d;
      if (d.startsWith('1') && d.length === 10) return '880' + d;
      return d.length >= 10 && d.length <= 15 ? d : '';
    },
    waMessage(stu, rec, kind) {
      const tpl = ((this._gateCfgRec && this._gateCfgRec.waTemplate) || '').trim() || DEF_WA;
      const date = (() => { try { return new Date(this.gateDate() + 'T00:00:00').toLocaleDateString('bn-BD', { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return this.gateDate(); } })();
      const status = kind === 'early' ? `স্কুল ছুটির আগে (${(rec && rec.outTime ? rec.outTime.slice(0, 5) : '')}-এ) বের হয়ে গেছে`
        : kind === 'late' ? `দেরিতে (${(rec && rec.inTime ? rec.inTime.slice(0, 5) : '')}-এ) স্কুলে এসেছে` : 'স্কুলে অনুপস্থিত';
      const school = (this.settings && (this.settings.nameBn || this.settings.nameEn)) || '';
      const map = { 'নাম': stu.nameBn, 'শ্রেণী': CLASS_LABELS_BN[stu.cls] || stu.cls, 'রোল': this.bnNum(stu.roll), 'তারিখ': date, 'অবস্থা': status, 'সময়': rec ? (rec.inTime || '') : '', 'স্কুল': school };
      return tpl.replace(/\{([^}]+)\}/g, (m, k) => (k in map ? map[k] : m));
    },
    waLink(stu, rec, kind) {
      const ph = this.waPhone(stu.mobile);
      return ph ? `https://wa.me/${ph}?text=${encodeURIComponent(this.waMessage(stu, rec, kind))}` : '';
    },
    /** গেট-তালিকার সারিতে WhatsApp বোতাম যোগ (রেন্ডারের পরে) */
    _gateAddWa() {
      const view = (byId('gate-f-view') || {}).value;
      const kind = { notyet: 'absent', early: 'early', late: 'late' }[view];
      const head = byId('gate-thead'), body = byId('gate-table-body');
      if (!kind || !head || !body) return;
      const hr = head.querySelector('tr'); if (hr && !hr.querySelector('.wa-th')) hr.insertAdjacentHTML('beforeend', '<th class="p-2 wa-th no-print">WhatsApp</th>');
      const date = this.gateDate();
      body.querySelectorAll('tr').forEach(tr => {
        const uid = (tr.children[3] || {}).textContent; if (!uid || tr.querySelector('.wa-td')) return;
        const stu = (this.students || []).find(s => s.uid === uid.trim() && s.session === this.session); if (!stu) return;
        const rec = this.gatelog.find(r => r.id === this._gateId(date, stu.uid)) || null;
        const link = this.waLink(stu, rec, kind);
        tr.insertAdjacentHTML('beforeend', `<td class="p-2 wa-td no-print text-center">${link ? `<a href="${link}" target="_blank" rel="noopener" class="px-2 py-0.5 rounded-lg bg-green-600 text-white font-bold">💬 পাঠান</a>` : '<span class="text-slate-400" title="শিক্ষার্থীর মোবাইল নম্বর নেই">—</span>'}</td>`);
      });
    },

    /* ---------- ২) ফলাফল বিশ্লেষণ ---------- */
    /** খাঁটি হিসাব: computeClassResults-এর আউটপুট → পরিসংখ্যান (পরীক্ষাযোগ্য) */
    analyzeResults(data) {
      const results = (data && data.results) || [];
      const total = results.length, passed = results.filter(r => r.passed).length;
      const bucket = (r) => !r.passed ? 'F' : r.gpa >= 5 ? 'A+' : r.gpa >= 4 ? 'A' : r.gpa >= 3.5 ? 'A-' : r.gpa >= 3 ? 'B' : r.gpa >= 2 ? 'C' : 'D';
      const dist = { 'A+': 0, 'A': 0, 'A-': 0, 'B': 0, 'C': 0, 'D': 0, 'F': 0 };
      results.forEach(r => { dist[bucket(r)]++; });
      const subs = new Map();
      results.forEach(r => (r.subDetails || []).forEach(d => {
        const code = d.sub && d.sub.code; if (code == null) return;
        const o = subs.get(code) || { code, name: d.sub.name || String(code), appeared: 0, passed: 0, sum: 0 };
        o.appeared++; if (d.passed) o.passed++; o.sum += Number(d.total) || 0;
        subs.set(code, o);
      }));
      const subjectStats = Array.from(subs.values()).map(o => ({ ...o, rate: o.appeared ? (o.passed / o.appeared) * 100 : 0, avg: o.appeared ? o.sum / o.appeared : 0 })).sort((a, b) => a.rate - b.rate);
      const weak = results.filter(r => !r.passed || r.gpa < 2.5).map(r => ({
        roll: r.stu ? r.stu.roll : (r.roll || ''), name: r.stu ? r.stu.nameBn : (r.name || ''), uid: r.stu ? r.stu.uid : (r.uid || ''),
        gpa: r.gpa, failed: r.failedCount || 0, failedSubs: (r.subDetails || []).filter(d => !d.passed).map(d => (d.sub && d.sub.name) || '')
      })).sort((a, b) => b.failed - a.failed || a.gpa - b.gpa);
      const avgGpa = passed ? results.filter(r => r.passed).reduce((s, r) => s + r.gpa, 0) / passed : 0;
      return { total, passed, failed: total - passed, passRate: total ? (passed / total) * 100 : 0, avgGpa, dist, subjectStats, weak };
    },
    /** মাসভিত্তিক হাজিরার হার (সংরক্ষিত P/A থেকে) — এক শ্রেণী-বিভাগের */
    attendanceTrend(cls, grp) {
      const out = [];
      (this.attendance || []).filter(a => a.session === this.session && a.cls === cls && (grp === 'ALL' || a.grp === grp)).forEach(a => {
        let p = 0, ab = 0;
        Object.values(a.records || {}).forEach(days => Object.values(days || {}).forEach(v => { if (v === 'P') p++; else if (v === 'A') ab++; }));
        if (p + ab > 0) out.push({ month: a.month, rate: (p / (p + ab)) * 100, p, a: ab });
      });
      const m = new Map(); out.forEach(o => { const x = m.get(o.month) || { month: o.month, p: 0, a: 0 }; x.p += o.p; x.a += o.a; m.set(o.month, x); });
      return Array.from(m.values()).map(x => ({ month: x.month, rate: (x.p / (x.p + x.a)) * 100, p: x.p, a: x.a })).sort((a, b) => a.month.localeCompare(b.month));
    },
    renderResultAnalysis() {
      const box = byId('res-analysis-body'); if (!box) return;
      const mode = (byId('res-mode') || {}).value || 'Half-Yearly', cls = (byId('res-class') || {}).value || '6', grp = (byId('res-group') || {}).value || 'General';
      let data;
      try { data = this.computeClassResults(cls, grp, mode); } catch (e) { box.innerHTML = '<div class="text-xs text-rose-600">ফলাফল হিসাব করা যায়নি।</div>'; return; }
      const A = this.analyzeResults(data);
      if (!A.total) { box.innerHTML = '<div class="text-xs text-slate-400">এই শ্রেণী/বিভাগে কোনো শিক্ষার্থী নেই।</div>'; return; }
      const bar = (pct, color) => `<div class="h-3 rounded bg-slate-200 dark:bg-slate-700 overflow-hidden"><div class="h-3 rounded" style="width:${Math.max(0, Math.min(100, pct)).toFixed(1)}%;background:${color}"></div></div>`;
      const colors = { 'A+': '#059669', 'A': '#10b981', 'A-': '#14b8a6', 'B': '#0ea5e9', 'C': '#f59e0b', 'D': '#f97316', 'F': '#e11d48' };
      const maxD = Math.max(1, ...Object.values(A.dist));
      const tr = this.attendanceTrend(cls, grp);
      const MONTH_BN = ['জানু', 'ফেব্রু', 'মার্চ', 'এপ্রি', 'মে', 'জুন', 'জুলা', 'আগ', 'সেপ্টে', 'অক্টো', 'নভে', 'ডিসে'];
      const W = 360, H = 130, pad = 22;
      const pts = tr.map((p, i) => [pad + (tr.length > 1 ? (i * (W - 2 * pad)) / (tr.length - 1) : (W - 2 * pad) / 2), H - pad - (p.rate / 100) * (H - 2 * pad)]);
      const svg = tr.length ? `<svg viewBox="0 0 ${W} ${H}" class="w-full max-w-md" role="img" aria-label="মাসভিত্তিক হাজিরার প্রবণতা">
          <line x1="${pad}" y1="${H - pad}" x2="${W - pad}" y2="${H - pad}" stroke="#94a3b8" stroke-width="1"/><line x1="${pad}" y1="${pad}" x2="${pad}" y2="${H - pad}" stroke="#94a3b8" stroke-width="1"/>
          <polyline fill="none" stroke="#0ea5e9" stroke-width="2.5" points="${pts.map(p => p.join(',')).join(' ')}"/>
          ${pts.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="#0ea5e9"/><text x="${p[0]}" y="${p[1] - 7}" font-size="9" text-anchor="middle" fill="currentColor">${tr[i].rate.toFixed(0)}%</text><text x="${p[0]}" y="${H - 6}" font-size="9" text-anchor="middle" fill="currentColor">${MONTH_BN[Number(tr[i].month) - 1] || tr[i].month}</text>`).join('')}</svg>` : '<div class="text-xs text-slate-400">এই শ্রেণীর কোনো মাসের সংরক্ষিত হাজিরা নেই।</div>';
      box.innerHTML = `
        <div class="grid grid-cols-2 md:grid-cols-4 gap-2 text-center text-xs font-bold">
          <div class="rounded-xl p-3 bg-slate-100 dark:bg-slate-800"><div class="text-xl font-extrabold">${this.bnNum(A.total)}</div>মোট</div>
          <div class="rounded-xl p-3 bg-emerald-100 text-emerald-800"><div class="text-xl font-extrabold">${this.bnNum(A.passed)}</div>উত্তীর্ণ</div>
          <div class="rounded-xl p-3 bg-rose-100 text-rose-800"><div class="text-xl font-extrabold">${this.bnNum(A.failed)}</div>অকৃতকার্য</div>
          <div class="rounded-xl p-3 bg-sky-100 text-sky-800"><div class="text-xl font-extrabold">${this.bnNum(A.passRate.toFixed(1))}%</div>পাসের হার • গড় GPA ${this.bnNum(A.avgGpa.toFixed(2))}</div></div>
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div><div class="text-xs font-extrabold mb-1.5">GPA বিভাজন</div>${Object.keys(A.dist).map(k => `<div class="flex items-center gap-2 text-[11px] mb-1"><span class="w-8 font-bold">${k}</span><div class="flex-1">${bar((A.dist[k] / maxD) * 100, colors[k])}</div><span class="w-8 text-right font-bold">${this.bnNum(A.dist[k])}</span></div>`).join('')}</div>
          <div><div class="text-xs font-extrabold mb-1.5">বিষয়ভিত্তিক পাসের হার (কম থেকে বেশি)</div><div class="max-h-60 overflow-y-auto pr-1">${A.subjectStats.map(s => `<div class="mb-1.5"><div class="flex justify-between text-[11px]"><span class="font-bold truncate">${this.esc(s.name)}</span><span>${this.bnNum(s.rate.toFixed(1))}% (${this.bnNum(s.passed)}/${this.bnNum(s.appeared)})</span></div>${bar(s.rate, s.rate < 70 ? '#e11d48' : s.rate < 90 ? '#f59e0b' : '#10b981')}</div>`).join('') || '<div class="text-xs text-slate-400">বিষয়ের তথ্য নেই</div>'}</div></div>
        </div>
        <div><div class="text-xs font-extrabold mb-1.5">দুর্বল শিক্ষার্থী (অকৃতকার্য বা GPA ২.৫-এর নিচে) — ${this.bnNum(A.weak.length)} জন</div>
          <div class="overflow-x-auto max-h-64 overflow-y-auto rounded-xl border border-slate-200 dark:border-slate-700"><table class="w-full text-[11px]"><thead class="sticky top-0 bg-slate-100 dark:bg-slate-800"><tr><th class="p-1.5 text-left">রোল</th><th class="p-1.5 text-left">নাম</th><th class="p-1.5">GPA</th><th class="p-1.5">ফেল বিষয়</th><th class="p-1.5 text-left">কোন কোন বিষয়ে</th></tr></thead><tbody>${
            A.weak.map(w => `<tr class="border-b border-slate-100 dark:border-slate-800"><td class="p-1.5">${this.esc(w.roll)}</td><td class="p-1.5 font-bold">${this.esc(w.name)}</td><td class="p-1.5 text-center">${(w.gpa || 0).toFixed(2)}</td><td class="p-1.5 text-center">${this.bnNum(w.failed)}</td><td class="p-1.5">${this.esc(w.failedSubs.join(', '))}</td></tr>`).join('') || '<tr><td colspan="5" class="p-3 text-center text-slate-400">কেউ দুর্বল তালিকায় নেই 🎉</td></tr>'}</tbody></table></div></div>
        <div><div class="text-xs font-extrabold mb-1.5">মাসভিত্তিক হাজিরার প্রবণতা (সংরক্ষিত হাজিরা থেকে, উপস্থিত ÷ (উপস্থিত+অনুপস্থিত))</div>${svg}</div>`;
    },

    /* ---------- ৩) PDF ডাউনলোড ---------- */
    pdfMode() { try { return localStorage.getItem('serp_pdf') === '1'; } catch (e) { return false; } },
    togglePdfMode() {
      const on = !this.pdfMode();
      try { if (on) localStorage.setItem('serp_pdf', '1'); else localStorage.removeItem('serp_pdf'); } catch (e) { /* ignore */ }
      this._paintPdfBtn();
      this.toast(on ? 'প্রিন্ট বোতাম এখন সরাসরি PDF ফাইল ডাউনলোড করবে।' : 'আগের মতো ব্রাউজারের প্রিন্ট চালু।');
    },
    _paintPdfBtn() {
      const b = byId('pdf-mode-btn'); if (!b) return;
      const on = this.pdfMode();
      b.setAttribute('aria-pressed', String(on));
      const t = byId('pdf-mode-text'); if (t) t.textContent = on ? 'PDF মোড' : 'প্রিন্ট মোড';
      const i = byId('pdf-mode-ic'); if (i) i.textContent = on ? '⬇' : '🖨';
    },
    async _ensurePdfLib() {
      if (typeof window.html2pdf === 'function') return true;
      if (typeof this._loadScript === 'function') { try { await this._loadScript(PDF_URL); } catch (e) { /* নিচে যাচাই */ } }
      return typeof window.html2pdf === 'function';
    },
    async downloadPdf(html, name, landscape) {
      if (!(await this._ensurePdfLib())) { this.toast('PDF লাইব্রেরি লোড হয়নি — ইন্টারনেট দেখুন, অথবা হেডারের সুইচ দিয়ে প্রিন্ট মোডে ফিরুন।', 'error'); return false; }
      const stage = byId('print-stage');
      const prevHtml = stage.innerHTML, prevStyle = stage.getAttribute('style');
      stage.innerHTML = html;
      stage.style.cssText = `display:block !important;position:absolute;left:-10000px;top:0;width:${landscape ? '287mm' : '200mm'};background:#fff;color:#000`;
      try {
        const imgs = Array.from(stage.querySelectorAll('img'));
        await Promise.all(imgs.map(img => img.complete ? Promise.resolve() : new Promise(r => { img.onload = r; img.onerror = r; })));
        if (document.fonts && document.fonts.ready) { try { await document.fonts.ready; } catch (e) { /* ignore */ } }
        if (stage.querySelector('[data-ms-fit]') && typeof this.fitMarksheetPages === 'function') this.fitMarksheetPages(stage);
        await window.html2pdf().set({
          margin: [5, 5, 5, 5], filename: name, image: { type: 'jpeg', quality: 0.95 },
          html2canvas: { scale: 2, useCORS: true, backgroundColor: '#ffffff' },
          jsPDF: { unit: 'mm', format: 'a4', orientation: landscape ? 'landscape' : 'portrait' },
          pagebreak: { mode: ['css', 'legacy'] }
        }).from(stage).save();
        this.toast('PDF ফাইল ডাউনলোড হয়েছে।');
        return true;
      } catch (e) {
        console.warn('PDF', e); this.toast('PDF তৈরি করা যায়নি — প্রিন্ট মোডে ফিরে ব্রাউজারের প্রিন্ট থেকে "PDF হিসেবে সংরক্ষণ" করুন।', 'error'); return false;
      } finally {
        stage.innerHTML = prevHtml;
        if (prevStyle === null) stage.removeAttribute('style'); else stage.setAttribute('style', prevStyle);
      }
    }
  });

  // printHTML: PDF মোড চালু থাকলে window.print-এর বদলে PDF (অনুমতি ও লগ আগের মতো); বন্ধ থাকলে অপরিবর্তিত
  const origPrint = App.printHTML;
  App.printHTML = function (html, landscape) {
    if (!this.pdfMode()) return origPrint.apply(this, arguments);
    if (this.authInfo && !this.can('print')) return origPrint.apply(this, arguments);          // গার্ড নিজেই আটকাবে ও বার্তা দেবে
    const tab = (this.activeTab || 'print').replace(/[^a-z0-9]/gi, '');
    const name = `${tab}_${new Date().toISOString().slice(0, 10)}.pdf`;
    if (this.authInfo) this.logAudit('প্রিন্ট', 'PDF ডাউনলোড', name);
    return this.downloadPdf(html, name, !!landscape);
  };
  // গেট-তালিকা রেন্ডারের পরে WhatsApp বোতাম
  const origGate = App.renderGate;
  App.renderGate = function () { const r = origGate.apply(this, arguments); try { this._gateAddWa(); } catch (e) { console.warn('wa', e); } return r; };
  document.addEventListener('DOMContentLoaded', () => App._paintPdfBtn());
})();

/* ==================== বুট-কভার সরানো ====================
 * index.html-এর #boot-cover অ্যাপ প্রস্তুত না হওয়া পর্যন্ত ড্যাশবোর্ড ঢেকে রাখে। secure-login.js তার নিজের App.init-এ
 * এই (মোড়ানো) init-কেই মূল হিসেবে ডাকে, তাই লোকাল-সেশন রিস্টোর ও নতুন লগইন, দুই পথেই init শেষে কভার সরে।
 * লগইন/প্রোডাক্ট-কি পেজ কভারের ওপরে আসে (বেশি z-index)। init ব্যর্থ হলেও কভার সরে, যাতে ত্রুটির বার্তা দেখা যায়। */
(function () {
  const origInit = App.init;
  App.hideBootCover = function () {
    const c = document.getElementById('boot-cover');
    if (!c) return;
    c.style.transition = 'opacity .18s ease';
    c.style.opacity = '0';
    setTimeout(() => { if (c.parentNode) c.remove(); }, 220);
  };
  App.init = async function () {
    try { return await origInit.apply(this, arguments); }
    finally { App.hideBootCover(); }
  };
})();

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { App.closeMarksheetPreview(); App.closeQuickMarkModal(); }
});
// মোবাইল/ট্যাবলেটে মেনু খোলা থাকলে বাইরে ট্যাপ করলে বন্ধ হবে (শুধু ছোট স্ক্রিনে)
document.addEventListener('click', (e) => {
  if (window.innerWidth >= 1024 || document.body.classList.contains('sidebar-collapsed')) return;
  if (e.target.closest('#app-sidebar') || e.target.closest('[onclick*="toggleSidebar"]')) return;
  document.body.classList.add('sidebar-collapsed');
});
window.addEventListener('DOMContentLoaded', () => {
  if (window.innerWidth < 1024) document.body.classList.add('sidebar-collapsed');
  App.init();
});

// প্রিন্টের সময় ডার্ক মোড সাময়িকভাবে বন্ধ — ডার্ক থিমে প্রিন্ট পেজ কালো আসা ঠিক করার জন্য
(function () {
  let wasDark = false;
  function printLight() {
    const html = document.documentElement;
    if (html.classList.contains('dark')) { wasDark = true; html.classList.remove('dark'); }
  }
  function restoreTheme() {
    if (wasDark) { wasDark = false; document.documentElement.classList.add('dark'); }
  }
  window.addEventListener('beforeprint', printLight);
  window.addEventListener('afterprint', restoreTheme);
  if (window.matchMedia) {
    const mq = window.matchMedia('print');
    const onChange = (e) => { if (e.matches) printLight(); else restoreTheme(); };
    if (mq.addEventListener) mq.addEventListener('change', onChange);
    else if (mq.addListener) mq.addListener(onChange);
  }
})();
