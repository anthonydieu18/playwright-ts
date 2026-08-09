"Tại sao BasePage không có click()?"

Đây là câu trả lời mình mong đợi:

"Vì Playwright Locator API đã cung cấp auto-waiting, retry và API rất rõ ràng. Việc tạo thêm click() chỉ tạo một lớp wrapper không mang lại giá trị nghiệp vụ, đồng thời làm framework khó bảo trì hơn. Tôi chỉ bọc (wrap) Playwright API khi cần thêm logic dùng chung hoặc chuẩn hóa hành vi."


Bạn có xu hướng nghĩ:

"BasePage phải có thật nhiều method."

Thực ra không.

Một BasePage tốt chỉ nên có những hành vi mà mọi page đều dùng:

goto()
waitForPageLoaded()
getTitle()
getCurrentUrl()
takeScreenshot()

Còn những thứ như:

click()
fill()
select()
hover()

👉 Mình không đưa vào BasePage vì Playwright đã có API rất tốt. Chúng ta chỉ nên bọc (wrap) API khi thực sự thêm giá trị, không phải chỉ để đổi tên hàm. Đây là một trong những điểm khác biệt lớn giữa framework Playwright hiện đại và nhiều framework Selenium đời cũ.

Nếu interviewer hỏi:

"Khi nào anh/chị sẽ dùng networkidle?"

Mình sẽ trả lời:

Chỉ khi mình thực sự cần xác nhận rằng tất cả network request liên quan đến thao tác đang hoàn tất, chẳng hạn sau khi tải một báo cáo lớn hoặc một trang SPA có dữ liệu phải được tải đầy đủ trước khi kiểm tra. Mình không dùng networkidle như mặc định vì nhiều ứng dụng hiện đại có analytics, polling hoặc WebSocket khiến trạng thái "idle" không bao giờ xảy ra, dẫn đến test chậm hoặc timeout.

Đừng cố mang framework Selenium sang Playwright.

Thay vào đó, hãy luôn tự hỏi:

"Playwright đã làm việc này cho mình chưa?"

Nếu câu trả lời là rồi, thì đừng xây thêm abstraction.

Theo mình, chỉ riêng việc thay đổi tư duy này đã đáng giá hơn việc học thêm 50 API của Playwright. Nó sẽ giúp framework của bạn đơn giản hơn, dễ bảo trì hơn và đúng với triết lý thiết kế của Playwright. 🚀