import StudentCard from "@/components/StudentCard";
import { ScrollView, View } from "react-native";

export default function HomeScreen() {
  const data = [
  {
    id: "1",
    name: "Анна",
    role: "UX/UI дизайнер",
    desc: "Создаю удобные и красивые интерфейсы 🎨",
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80",
    button: "Подписаться",
    btnStep: 1,
  },
  {
    id: "2",
    name: "Дмитрий",
    role: "Мобильный разработчик",
    desc: "Разрабатываю приложения на React Native 📱",
    img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80",
    button: "Связаться",
    btnStep: 3,
  },
  {
    id: "3",
    name: "Мария",
    role: "Иллюстратор",
    desc: "Рисую цифровые иллюстрации каждый день ✍️",
    img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80",
    button: "Поддержать",
    btnStep: 5,
  },
];


  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#000" }}>
      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          justifyContent: "space-between",
          padding: 10,
          gap: 12,
        }}
      >
        {data.map((item) => (
          <View key={item.id} style={{ width: "47%" }}>
            <StudentCard {...item} />
          </View>
        ))}
      </View>
    </ScrollView>
  );
}