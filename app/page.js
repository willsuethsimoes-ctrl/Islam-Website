import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function IslamWebsite() {
  return (
    <div className="p-6 grid gap-6">
      <motion.h1 
        className="text-4xl font-bold text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        الإسلام (Islam)
      </motion.h1>

      <Card className="rounded-2xl shadow-lg">
        <CardContent className="p-4">
          <h2 className="text-2xl font-semibold mb-2">What is Islam?</h2>
          <p>
            Islam is a monotheistic religion that believes in one God (Allah). 
            It was revealed to the Prophet Muhammad (PBUH) over 1400 years ago. 
            Followers of Islam are called Muslims.
          </p>
        </CardContent>
      </Card>

      <Card className="rounded-2xl shadow-lg">
        <CardContent className="p-4">
          <h2 className="text-2xl font-semibold mb-2">The Five Pillars of Islam</h2>
          <ul className="list-disc ml-5">
            <li>Shahada (Faith)</li>
            <li>Salat (Prayer)</li>
            <li>Zakat (Charity)</li>
            <li>Sawm (Fasting during Ramadan)</li>
            <li>Hajj (Pilgrimage to Mecca)</li>
          </ul>
        </CardContent>
      </Card>

      <Card className="rounded-2xl shadow-lg">
        <CardContent className="p-4">
          <h2 className="text-2xl font-semibold mb-2">Holy Book</h2>
          <p>
            The holy book of Islam is the Qur'an. It is believed to be the word of God revealed to Prophet Muhammad (PBUH).
          </p>
        </CardContent>
      </Card>

      <Card className="rounded-2xl shadow-lg">
        <CardContent className="p-4">
          <h2 className="text-2xl font-semibold mb-2">Learn More</h2>
          <Button className="mt-2">Explore</Button>
        </CardContent>
      </Card>
    </div>
  );
}
