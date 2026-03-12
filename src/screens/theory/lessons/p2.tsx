import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';

type RootStackParamList = {
  lythuyetpindien: undefined;
};

type NavigationProp = StackNavigationProp<RootStackParamList>;

export default function LearningScreen() {
  const navigation = useNavigation<NavigationProp>();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#2e7d32" />
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={25} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>PIN ĐIỆN VÀ MÔI TRƯỜNG</Text>
        {/* Placeholder for alignment, if needed. Can be removed if not necessary. */}
        <View style={styles.backButton} /> 
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <View style={styles.label}>
            <Text style={styles.labelText}>PHẦN 2: TÁC ĐỘNG CỦA PIN ĐIỆN ĐẾN MÔI TRƯỜNG</Text>
          </View>

          {/* Section 2.1 */}
          <Text style={styles.sectionTitle}>
            2.1. Quá trình sản xuất pin và các vấn đề môi trường 🏭
          </Text>
          <Text style={styles.text}>
            Quá trình sản xuất pin điện, đặc biệt là pin lithium-ion, đòi hỏi việc khai thác các nguyên liệu quý giá như lithium, cobalt, và nickel. Việc khai thác và xử lý các nguyên liệu này có thể gây ra các tác động tiêu cực đến môi trường, bao gồm sự suy giảm tài nguyên thiên nhiên, ô nhiễm đất và nước, và ảnh hưởng đến các hệ sinh thái xung quanh. Ngoài ra, quá trình chế tạo pin còn phát thải một lượng lớn khí nhà kính, góp phần làm trầm trọng thêm biến đổi khí hậu. Việc gia tăng nhu cầu sử dụng pin điện cũng làm tăng cường áp lực lên các mỏ khoáng sản và các khu vực sản xuất, dẫn đến sự tiêu tốn tài nguyên không bền vững.
          </Text>

          {/* Section 2.2 */}
          <Text style={styles.sectionTitle}>
            2.2. Rủi ro từ việc sử dụng và thải bỏ pin ⚠️
          </Text>
          <Text style={styles.text}>
            Việc sử dụng và thải bỏ pin điện không chỉ mang lại những tiện ích cho cuộc sống hiện đại mà còn tiềm ẩn nhiều rủi ro môi trường và sức khỏe nếu không được xử lý đúng cách. Các rủi ro này có thể phát sinh từ quá trình sử dụng hàng ngày, sự hư hỏng của pin, và đặc biệt là cách thức thải bỏ hoặc tái chế pin.
          </Text>

          {/* Subsection 2.2.1 */}
          <Text style={styles.subsectionTitle}>
            2.2.1. Rủi ro trong quá trình sử dụng 🔥
          </Text>
          <Text style={styles.text}>
            - Khi sử dụng, pin điện có thể gặp phải nhiều vấn đề kỹ thuật, dẫn đến các sự cố tiềm ẩn ảnh hưởng đến môi trường và sức khỏe. Một trong những nguy cơ lớn là hiện tượng quá nhiệt (overheating). Khi pin bị sạc quá mức, sử dụng sai cách hoặc chịu tác động vật lý mạnh, nhiệt độ của pin có thể tăng đột ngột, dẫn đến cháy nổ. Các vụ cháy này không chỉ gây tổn thất về tài sản mà còn giải phóng các chất độc hại vào không khí, như các khí độc từ thành phần điện hóa trong pin.
            {'\n'}{'\n'}- Bên cạnh đó, chập mạch trong quá trình sử dụng cũng có thể xảy ra, đặc biệt là khi pin bị hư hỏng hoặc không được bảo trì đúng cách. Điều này có thể dẫn đến các tình huống nguy hiểm như phóng điện và cháy nổ, gây ô nhiễm không khí và làm ảnh hưởng đến sức khỏe con người. Các vụ cháy pin lithium-ion đã trở thành một vấn đề đáng lo ngại trong các phương tiện giao thông điện, thiết bị di động và các sản phẩm điện tử tiêu dùng.
          </Text>

          {/* Subsection 2.2.2 */}
          <Text style={styles.subsectionTitle}>
            2.2.2. Rủi ro khi thải bỏ pin 🗑️💧
          </Text>
          <Text style={styles.text}>
            - Rủi ro nghiêm trọng hơn lại đến từ việc thải bỏ pin khi hết tuổi thọ. Hầu hết các loại pin điện, đặc biệt là pin lithium-ion, không thể phân hủy trong tự nhiên, và nếu không được xử lý đúng cách, chúng sẽ trở thành một nguồn ô nhiễm lâu dài. Việc vứt bỏ pin vào rác thông thường hoặc để chúng bị thải ra môi trường có thể dẫn đến các hậu quả nghiêm trọng. Khi pin bị chôn vùi trong đất, các chất hóa học trong pin, bao gồm acid sulfuric, chì, cadmium và các hợp chất kim loại nặng khác, có thể rò rỉ và thấm vào đất, làm ô nhiễm nguồn nước ngầm.
            {'\n'}{'\n'}- Đặc biệt, nếu pin không được tái chế đúng cách, các nguyên liệu quý như lithium, cobalt và nickel sẽ bị lãng phí, đồng thời những kim loại nặng trong pin sẽ tích tụ trong môi trường và có thể ảnh hưởng đến sự phát triển của hệ sinh thái. Chúng có thể gây tổn hại cho thực vật, động vật và các sinh vật dưới nước, vì các chất độc hại này có thể xâm nhập vào chuỗi thực phẩm.
          </Text>
          
          {/* Subsection 2.2.3 */}
          <Text style={styles.subsectionTitle}>
            2.2.3. Các biện pháp giảm thiểu rủi ro ✅
          </Text>
          <Text style={styles.text}>
            - Để giảm thiểu các rủi ro từ việc sử dụng và thải bỏ pin, các biện pháp sau đây có thể được áp dụng:
            {'\n'}{'\n'}+ Quản lý và sử dụng pin đúng cách Các sản phẩm điện tử cần được sử dụng theo hướng dẫn của nhà sản xuất, tránh sạc pin quá mức và giảm thiểu nguy cơ quá nhiệt. Đồng thời, các thiết bị sử dụng pin cần được bảo trì định kỳ để phát hiện sớm những hư hỏng có thể xảy ra.
            {'\n'}{'\n'}+ Thải bỏ và tái chế đúng cách Pin cần được thu gom và xử lý đúng cách tại các cơ sở tái chế chuyên biệt. Các chương trình tái chế có thể giúp giảm thiểu ô nhiễm và phục hồi các nguyên liệu quý từ pin cũ. Các nước và khu vực có thể khuyến khích người dân tham gia vào việc thu gom và tái chế pin thông qua các chương trình thu hồi hoặc các điểm thu gom ở các cửa hàng, trung tâm tái chế.
            {'\n'}{'\n'}+ Phát triển công nghệ tái chế tiên tiến Đầu tư vào các công nghệ tái chế pin tiên tiến, giúp cải thiện hiệu quả thu hồi các kim loại quý và giảm thiểu nguy cơ ô nhiễm môi trường từ các chất độc hại trong pin.
            {'\n'}{'\n'}- Tóm lại, việc sử dụng và thải bỏ pin có thể tiềm ẩn nhiều rủi ro môi trường và sức khỏe. Tuy nhiên, nếu thực hiện đúng quy trình bảo quản, sử dụng và tái chế, chúng ta có thể giảm thiểu đáng kể những tác động tiêu cực này và góp phần bảo vệ môi trường.
          </Text>

          {/* Section 2.3 */}
          <Text style={styles.sectionTitle}>
            2.3. Ảnh hưởng của các kim loại nặng (như chì, cadmium, lithium) từ pin đối với hệ sinh thái ☠️
          </Text>
          <Text style={styles.text}>
            Các kim loại nặng có trong pin, bao gồm chì, cadmium và lithium, khi thải bỏ không đúng cách hoặc rò rỉ vào môi trường, có thể gây ra những tác động nghiêm trọng đến hệ sinh thái. Những kim loại này không chỉ là mối nguy hiểm đối với sức khỏe con người mà còn ảnh hưởng đến sự phát triển và tồn tại của các loài động vật và thực vật trong môi trường xung quanh.
          </Text>

          {/* Subsection 2.3.1 */}
          <Text style={styles.subsectionTitle}>
            2.3.1. Chì (Pb) 💀
          </Text>
          <Text style={styles.text}>
            - Chì là một trong những kim loại nặng được tìm thấy trong nhiều loại pin, đặc biệt là trong các pin acid chì sử dụng trong ô tô và các thiết bị công nghiệp. Chì có tác động cực kỳ tiêu cực đối với sức khỏe của cả con người và động vật, đồng thời gây hại cho môi trường. Khi chì bị rò rỉ vào đất hoặc nước, nó có thể tồn tại trong một thời gian dài, gây ô nhiễm nặng nề. Các động vật, đặc biệt là các loài thủy sinh, có thể hấp thụ chì qua thức ăn hoặc nước, dẫn đến ngộ độc chì.
            {'\n'}{'\n'}+ Tác động đến thực vật Chì có thể ức chế sự phát triển của cây cối. Khi chì xâm nhập vào đất, nó làm giảm khả năng hấp thụ nước và các dưỡng chất cần thiết của cây, ảnh hưởng đến sự quang hợp và sinh trưởng của thực vật. Các cây trồng bị ô nhiễm chì cũng có thể truyền kim loại này vào chuỗi thực phẩm, gây hại cho các loài động vật ăn cỏ và những sinh vật tiêu thụ thực vật.
            {'\n'}{'\n'}+ Tác động đến động vật Chì có tác động tiêu cực đến hệ thần kinh, hệ tuần hoàn và hệ sinh dục của động vật. Ở động vật, chì có thể gây giảm khả năng sinh sản, tăng tỉ lệ tử vong, rối loạn phát triển và các bệnh liên quan đến thần kinh. Chì trong nước cũng có thể tích tụ trong cơ thể các loài thủy sinh, gây hại cho toàn bộ hệ sinh thái nước.
          </Text>

          {/* Subsection 2.3.2 */}
          <Text style={styles.subsectionTitle}>
            2.3.2. Cadmium (Cd) ⚠️🧪
          </Text>
          <Text style={styles.text}>
            - Cadmium là một kim loại nặng độc hại thường được tìm thấy trong các loại pin nickel-cadmium (NiCd). Giống như chì, cadmium có thể tồn tại trong môi trường trong thời gian dài và gây ô nhiễm nghiêm trọng khi không được xử lý đúng cách.
            {'\n'}{'\n'}+ Tác động đến thực vật Cadmium có thể xâm nhập vào đất và gây hại cho sự phát triển của cây trồng. Nó ức chế khả năng hấp thụ các dưỡng chất thiết yếu như phospho và kali, dẫn đến sự suy yếu của cây. Các cây bị nhiễm cadmium có thể sinh trưởng chậm và dễ bị bệnh, đồng thời giảm năng suất nông sản. Cadmium cũng có thể tích tụ trong cây, và khi động vật hoặc con người ăn phải chúng, sẽ gây ra các vấn đề sức khỏe nghiêm trọng.
            {'\n'}{'\n'}+ Tác động đến động vật Cadmium là một chất độc rất nguy hiểm đối với động vật. Nó có thể gây tổn thương đến gan, thận và hệ sinh dục của động vật, làm giảm khả năng sinh sản và dẫn đến các bệnh mạn tính. Ở các loài thủy sinh, cadmium có thể gây tổn thương đến hệ thống hô hấp và tiêu hóa, dẫn đến giảm khả năng sinh tồn và phát triển của các loài này.
          </Text>

          {/* Subsection 2.3.3 */}
          <Text style={styles.subsectionTitle}>
            2.3.3. Lithium (Li) 🔋💧
          </Text>
          <Text style={styles.text}>
            - Lithium là một thành phần quan trọng trong pin lithium-ion, loại pin phổ biến trong các thiết bị di động, ô tô điện và các sản phẩm điện tử. Mặc dù lithium ít độc hơn so với chì và cadmium, nhưng nếu không được xử lý đúng cách, nó vẫn có thể gây ra các vấn đề môi trường nghiêm trọng.
            {'\n'}{'\n'}+ Tác động đến thực vật Khi lithium rò rỉ vào đất, nó có thể làm thay đổi độ pH của đất và ảnh hưởng đến khả năng hấp thụ nước và các chất dinh dưỡng của cây. Lithium cũng có thể gây độc cho các vi sinh vật đất, làm suy giảm độ phì nhiêu của đất. Các cây trồng bị nhiễm lithium có thể trở nên yếu đuối, dễ bị sâu bệnh và có năng suất thấp.
            {'\n'}{'\n'}+ Tác động đến động vật Lithium, nếu xâm nhập vào nguồn nước, có thể gây tác động xấu đến các loài thủy sinh. Nó làm giảm sự sống của tảo và các sinh vật dưới nước khác, làm suy yếu hệ sinh thái nước. Ở động vật, lithium có thể tích tụ trong cơ thể và gây các vấn đề về hệ thần kinh, thận và tim mạch. Sự tích tụ lithium trong chuỗi thức ăn có thể dẫn đến nguy cơ ngộ độc cho các động vật ăn thịt và con người.
          </Text>

          <Text style={styles.text}>
            - Các kim loại nặng trong pin, như chì, cadmium và lithium, nếu không được quản lý đúng cách trong suốt vòng đời của pin, có thể gây ra những tác động nghiêm trọng và lâu dài đến hệ sinh thái. Chúng không chỉ ảnh hưởng đến sự phát triển và sinh trưởng của thực vật mà còn gây tổn hại cho động vật và toàn bộ các chuỗi thức ăn trong tự nhiên. Để giảm thiểu những tác động này, việc tái chế pin và xử lý chúng một cách bền vững là rất cần thiết.
          </Text>

          {/* Section 2.4 */}
          <Text style={styles.sectionTitle}>
            2.4. Phân tích vòng đời của pin: Từ khai thác nguyên liệu đến thải bỏ 🔄
          </Text>
          <Text style={styles.text}>
            - Vòng đời của pin bao gồm các giai đoạn:
            {'\n'}{'\n'}+ Khai thác nguyên liệu Tiêu hao tài nguyên thiên nhiên và gây ra tác động tiêu cực đến môi trường. ⛏️
            {'\n'}{'\n'}+ Sản xuất Phát thải khí nhà kính và rác thải nguy hại trong quá trình chế tạo. 💨
            {'\n'}{'\n'}+ Sử dụng Rủi ro từ cháy nổ hoặc rò rỉ hóa chất độc hại. 💥
            {'\n'}{'\n'}+ Tái chế hoặc thải bỏ Hiện nay, việc tái chế pin chưa đạt hiệu quả cao, và khi thải bỏ sai cách, các nguyên tố độc hại từ pin có thể gây ô nhiễm nghiêm trọng và lâu dài. ♻️➡️🗑️
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eef3ee', // Nền màu sáng hơn, thân thiện hơn
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between', // Đảm bảo các thành phần dàn đều
    backgroundColor: '#2e7d32', // Màu xanh đậm hơn, chuyên nghiệp hơn
    paddingVertical: 15, // Tăng padding
    paddingHorizontal: 18, // Tăng padding
    borderBottomLeftRadius: 20, // Bo góc lớn hơn
    borderBottomRightRadius: 20, // Bo góc lớn hơn
    elevation: 8, // Tăng độ nổi khối
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  backButton: {
    padding: 5, // Thêm padding cho nút back để dễ bấm hơn
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    color: 'white',
    fontWeight: '800', // Đậm hơn
    fontSize: 18, // Lớn hơn một chút
    // Không cần marginRight 24 nếu dùng justify-content: 'space-between' và có placeholder
  },
  content: {
    padding: 18, // Tăng padding cho nội dung tổng thể
    paddingBottom: 80,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 18, // Bo góc lớn hơn cho card
    padding: 22, // Tăng padding bên trong card
    shadowColor: '#000',
    shadowOpacity: 0.08, // Tăng nhẹ shadow
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8, // Tăng shadow radius
    elevation: 6, // Tăng độ nổi khối
    marginTop: 10, // Thêm một chút khoảng cách từ header
  },
  label: {
    position: 'absolute',
    top: -15, // Dịch lên trên một chút để không bị che bởi bo góc
    alignSelf: 'center',
    backgroundColor: '#ffd740', // Màu vàng tươi hơn
    paddingHorizontal: 22,
    paddingVertical: 7,
    borderRadius: 25, // Bo góc tròn hơn
    shadowColor: '#000',
    shadowOpacity: 0.15, // Tăng shadow
    shadowOffset: { width: 0, height: 2 },
    elevation: 5,
    zIndex: 10,
    borderWidth: 1, // Thêm border nhẹ
    borderColor: '#ffc107', // Màu border tương đồng
  },
  labelText: {
    fontWeight: '800', // Đậm hơn
    fontSize: 14, // Lớn hơn một chút
    color: '#5a4a00', // Màu chữ đậm hơn để dễ đọc trên nền vàng
    textTransform: 'uppercase', // Chữ hoa để nổi bật
  },
  sectionTitle: {
    fontWeight: 'bold',
    fontSize: 16, // Lớn hơn một chút
    marginBottom: 8, // Tăng khoảng cách dưới
    marginTop: 25, // Khoảng cách từ label hoặc section trước
    color: '#1a7a3a', // Màu xanh lá cây đậm hơn, phù hợp với chủ đề môi trường
  },
  subsectionTitle: {
    fontWeight: '600', // Đậm vừa phải cho tiêu đề con
    fontSize: 14.5, // Kích thước hợp lý
    marginBottom: 5,
    marginTop: 15, // Khoảng cách từ đoạn văn trước
    color: '#388e3c', // Màu xanh lá cây trung tính
    paddingLeft: 10, // Thụt lề nhẹ để phân biệt
    borderLeftWidth: 3, // Đường kẻ bên trái để nổi bật
    borderLeftColor: '#81c784', // Màu đường kẻ nhạt hơn
  },
  text: {
    fontSize: 14.5, // Kích thước chữ tốt hơn cho khả năng đọc
    lineHeight: 24, // Tăng khoảng cách dòng để dễ đọc hơn
    color: '#333333', // Màu chữ đậm hơn để tăng độ tương phản
    marginTop: 6, // Tăng khoảng cách trên
    // Loại bỏ khoảng trắng thừa ở đầu dòng nếu có
    textAlign: 'justify', // Căn đều văn bản
  },
});