import { ServiceDetailsData } from "@/types/service";

const mockDatabase: Record<string, Record<string, ServiceDetailsData>> = {
  ar: {
    "legal-consultation": {
      id: "legal-consultation",
      title: "خدمات الاستشارات القانونية",
      headerIntro: "تعد مؤسستنا من المكاتب القانونية الرائدة التي تقدم خدمات استشارية استثنائية للأفراد والشركات. مهمتنا هي توفير الدعم القانوني الشامل والمتخصص لتلبية احتياجات عملائنا، وتقديم أفضل الحلول القانونية في مختلف القضايا والمجالات القانونية على النحو التالي:",
      sections: [
        {
          title: "الاستشارات القانونية العامة",
          blocks: [
            {
              heading: "نقدم في المؤسسة استشارات قانونية شاملة تغطي كافة الجوانب القانونية التي قد يواجهها عملاؤنا في حياتهم اليومية أو أنشطتهم التجارية. هدفنا هو تقديم مشورة دقيقة مبنية على فهم عميق للقوانين المحلية والدولية.",
            }
          ]
        },
        {
          title: "الاستشارات القانونية للشركات",
          blocks: [
            {
              heading: "نحن في المكتب ندرك أهمية الاستشارات القانونية للشركات في بناء وتعزيز أعمالها.",
            },
            {
              heading: "تتضمن خدماتنا الاستشارية ما يلي:",
              bullets: [
                "تأسيس وتسجيل الشركات.",
                "كافة أنواع العقود والاتفاقيات.",
                "النزاعات التجارية.",
                "الامتثال للقوانين واللوائح المحلية والدولية."
              ]
            }
          ]
        },
        {
          title: "الاستشارات القانونية للأفراد",
          blocks: [
            {
              heading: "تقدم المؤسسة خدمات استشارية مخصصة للأفراد، وتشمل:",
              bullets: [
                "قضايا الأسرة مثل الطلاق، والنفقة، والحضانة.",
                "شؤون العقارات مثل شراء، وبيع، وتأجير العقارات.",
                "قضايا العمل مثل التوظيف، والإنهاء التعسفي.",
                "القضايا الجنائية والدفاع عن الحقوق الشخصية."
              ]
            }
          ]
        }
      ],
      footerIntro: "في مؤسستنا، نهدف إلى تقديم أفضل الخدمات القانونية لضمان حقوقك وتقديم حلول قانونية فعالة. اتصل بنا اليوم للحصول على استشارة قانونية مهنية وشاملة."
    }
  },
  en: {
    "legal-consultation": {
      id: "legal-consultation",
      title: "Legal Consultation Services",
      headerIntro: "Law Firm is one of the leading legal offices that offer exceptional advisory services for both individuals and companies. Our mission is to provide comprehensive and specialized legal support to meet our clients' needs and offer the best legal solutions in various cases and legal fields, we provide our legal consultations services as a follow:",
      sections: [
        {
          title: "General Legal Consultations",
          blocks: [
            {
              heading: "At Law Firm, we provide comprehensive legal consultations covering all legal aspects that our clients may encounter in their daily lives or business activities. Our goal is to offer accurate legal advice based on a deep understanding of local and international laws.",
            }
          ]
        },
        {
          title: "Corporate Legal Consultations",
          blocks: [
            {
              heading: "We at the Law Firm understand the importance of legal consultations for companies in building and enhancing their businesses.",
            },
            {
              heading: "Our advisory services about:",
              bullets: [
                "Establishing and registering companies.",
                "All kinds of contracts and agreements.",
                "Commercial disputes.",
                "Compliance with local and international laws and regulations."
              ]
            }
          ]
        },
        {
          title: "Individual Legal Consultations",
          blocks: [
            {
              heading: "Law Firm offers customized advisory services for individuals, including:",
              bullets: [
                "Family issues such as divorce, alimony, and custody.",
                "Real estate matters like buying, selling, and renting properties.",
                "Employment issues such as hiring and wrongful termination.",
                "Criminal cases and defending personal rights."
              ]
            }
          ]
        }
      ],
      footerIntro: "At Law Firm, we aim to provide the best legal services to ensure your rights and offer effective legal solutions. Contact us today to receive professional and comprehensive legal consultation."
    }
  }
};

export const fetchServiceDetails = async (id: string, locale: string): Promise<ServiceDetailsData | null> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 800));
  
  const localizedDb = mockDatabase[locale] || mockDatabase["en"];
  const service = localizedDb[id];
  
  return service || null;
};
