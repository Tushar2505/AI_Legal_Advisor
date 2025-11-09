import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import { Book } from "lucide-react";

export default function DownloadConstitutionPage() {
  const [, setLocation] = useLocation();

  // ✅ Complete list with 20 Indian language versions
  const versions = [
    { lang: "Marathi", url: "https://cdnbbsr.s3waas.gov.in/s380537a945c7aaa788ccfcdf1b99b5d8f/uploads/2023/07/202507081043003900.pdf" },
    { lang: "English / Hindi", url: "https://lddashboard.legislative.gov.in/sites/default/files/coi/COI_2024.pdf" },
    { lang: "Assamese", url: "https://cdnbbsr.s3waas.gov.in/s380537a945c7aaa788ccfcdf1b99b5d8f/uploads/2025/08/20250926396642338.pdf" },
    { lang: "Bengali", url: "https://lddashboard.legislative.gov.in/sites/default/files/Constitution%20of%20India%20in%20Bengali%2C%20Version%202022.pdf" },
    { lang: "Gujarati", url: "https://lddashboard.legislative.gov.in/sites/default/files/constitution_india_gujarati_18122017.pdf" },
    { lang: "Kannada", url: "https://cdnbbsr.s3waas.gov.in/s380537a945c7aaa788ccfcdf1b99b5d8f/uploads/2023/05/2023051228.pdf" },
    { lang: "Malayalam", url: "https://lddashboard.legislative.gov.in/sites/default/files/Constitution%20of%20India_0.pdf" },
    { lang: "Tamil", url: "https://lddashboard.legislative.gov.in/sites/default/files/Tamil%20version%20Constitution%20of%20India.pdf" },
    { lang: "Telugu", url: "https://cdnbbsr.s3waas.gov.in/s380537a945c7aaa788ccfcdf1b99b5d8f/uploads/2025/08/202508081113544342.pdf" },
    { lang: "Punjabi", url: "https://cdnbbsr.s3waas.gov.in/s380537a945c7aaa788ccfcdf1b99b5d8f/uploads/2024/06/202406101557910252.pdf" },
    { lang: "Odia", url: "https://lddashboard.legislative.gov.in/sites/default/files/The%20Constitution%20of%20Indian.pdf" },
    { lang: "Urdu", url: "https://cdnbbsr.s3waas.gov.in/s380537a945c7aaa788ccfcdf1b99b5d8f/uploads/2025/08/20250809723669617.pdf" },
    { lang: "Konkani", url: "https://lddashboard.legislative.gov.in/sites/default/files/The%20Constitution%20of%20India%20in%20Konkani.pdf" },
    { lang: "Manipuri", url: "https://cdnbbsr.s3waas.gov.in/s380537a945c7aaa788ccfcdf1b99b5d8f/uploads/2024/05/202405021629832212.pdf" },
    { lang: "Nepali", url: "https://lddashboard.legislative.gov.in/sites/default/files/The%20Constitution%20of%20India%20in%20Nepali.pdf" },
    { lang: "Sanskrit", url: "https://cdnbbsr.s3waas.gov.in/s380537a945c7aaa788ccfcdf1b99b5d8f/uploads/2024/11/20241128615803263.pdf" },
    { lang: "Sindhi", url: "https://lddashboard.legislative.gov.in/sites/default/files/The%20Constitution%20of%20India%20in%20Sindhi.pdf" },
    { lang: "Dogri", url: "https://cdnbbsr.s3waas.gov.in/s380537a945c7aaa788ccfcdf1b99b5d8f/uploads/2023/07/2023072627.pdf" },
    { lang: "Maithili", url: "https://cdnbbsr.s3waas.gov.in/s380537a945c7aaa788ccfcdf1b99b5d8f/uploads/2024/11/20241128416743979.pdf" },
    { lang: "Kashmiri", url: "https://cdnbbsr.s3waas.gov.in/s380537a945c7aaa788ccfcdf1b99b5d8f/uploads/2025/02/20250224781050580.pdf" },
  ];

  return (
    <div className="min-h-screen bg-background py-24">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <Card className="p-10 shadow-lg transition-all duration-300 hover:shadow-xl">
          <div className="flex flex-col items-center space-y-6">
            <Book className="w-12 h-12 text-primary" />
            <h1 className="text-4xl font-bold text-foreground">
              Download the Constitution of India – Language Versions
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Choose your preferred language to download the official Constitution of India.  
              All links are verified from the Government of India’s <strong>Legislative Department</strong>.
            </p>

            <div className="w-full overflow-x-auto mt-6">
              <table className="w-full text-left border-collapse rounded-lg overflow-hidden">
                <thead>
                  <tr className="border-b bg-muted/50">
                    <th className="px-4 py-3 text-sm font-semibold">#</th>
                    <th className="px-4 py-3 text-sm font-semibold">Language</th>
                    <th className="px-4 py-3 text-sm font-semibold text-center">Download</th>
                  </tr>
                </thead>
                <tbody>
                  {versions.map((v, i) => (
                    <tr
                      key={i}
                      className="border-b hover:bg-muted/10 transition-all"
                    >
                      <td className="px-4 py-3">{i + 1}</td>
                      <td className="px-4 py-3 font-medium">{v.lang}</td>
                      <td className="px-4 py-3 text-center">
                        <Button
                          size="sm"
                          variant="outline"
                          asChild
                        >
                          <a
                            href={v.url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Download
                          </a>
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <Button
              size="lg"
              variant="secondary"
              className="gap-2 mt-10"
              onClick={() => setLocation("/about-constitution")}
            >
              Back to About Constitution
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
