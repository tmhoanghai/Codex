export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export type QuizType = 'multiple-choice' | 'guess-output' | 'drag-drop';

export interface Quiz {
  id: string;
  type?: QuizType;
  question: string;
  codeSnippet?: string;
  options: string[];
  answerIndex: number;
  codeTemplate?: string;
  dragOptions?: string[];
  correctAnswers?: string[];
}

export interface TestCase {
  input: string;
  expectedOutput: string;
}

export interface Practice {
  id: string;
  title: string;
  difficulty: Difficulty;
  description: string;
  template: string;
  testCases: TestCase[];
  solution?: string;
  isBoss?: boolean;
}

export interface LessonContent {
  story?: string;
  concept: string;
  example: string;
  idea: string;
  code: string;
  output?: string;
  explanation: string;
  simpleExplanation?: string;
  whenToUse: string;
  commonMistakes: string;
  quickTips: string;
  steps?: { line: number; explanation: string; variables?: Record<string, string> }[];
  examplePractice?: Practice;
}

export interface Lesson {
  id: string;
  title: string;
  category: string;
  content: LessonContent;
  quizzes: Quiz[];
  practices: Practice[];
}

export const CATEGORIES = [
  "C++ BASIC",
  "LOOPS",
  "ARRAYS",
  "DATA STRUCTURES",
  "SORT",
  "GRAPH",
  "PREFIX SUM",
  "FREQUENCY",
  "SEARCH"
];

const ALL_PRACTICES: Record<string, Practice[]> = {
  "l1": [
    {
      id: "l1_p1",
      title: "Tính tổng hai số",
      difficulty: "Easy",
      description: "Nhập vào hai số nguyên a và b. Hãy in ra tổng của chúng.",
      template: "#include <iostream>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "5 10", expectedOutput: "15" },
        { input: "-2 7", expectedOutput: "5" }
      ],
      solution: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a, b;\n    cin >> a >> b;\n    cout << a + b;\n    return 0;\n}"
    },
    {
      id: "l1_p2",
      title: "Diện tích hình chữ nhật",
      difficulty: "Easy",
      description: "Nhập vào chiều dài và chiều rộng. Tính diện tích.",
      template: "#include <iostream>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "4 5", expectedOutput: "20" }
      ],
      solution: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int d, r;\n    cin >> d >> r;\n    cout << d * r;\n    return 0;\n}"
    },
    {
      id: "l1_p3",
      title: "Chu vi hình tròn",
      difficulty: "Medium",
      description: "Nhập bán kính r (số thực). Tính chu vi hình tròn với PI = 3.14.",
      template: "#include <iostream>\n#include <iomanip>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "5", expectedOutput: "31.40" }
      ],
      solution: "#include <iostream>\n#include <iomanip>\nusing namespace std;\n\nint main() {\n    double r;\n    cin >> r;\n    cout << fixed << setprecision(2) << 2 * 3.14 * r;\n    return 0;\n}"
    },
    {
      id: "l1_p4",
      title: "Hoán đổi giá trị",
      difficulty: "Medium",
      description: "Nhập 2 số a, b. Hoán đổi giá trị của chúng và in ra.",
      template: "#include <iostream>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "1 2", expectedOutput: "2 1" }
      ],
      solution: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a, b;\n    cin >> a >> b;\n    int temp = a; a = b; b = temp;\n    cout << a << \" \" << b;\n    return 0;\n}"
    },
    {
      id: "l1_p5",
      title: "Khoảng cách 2 điểm",
      difficulty: "Hard",
      description: "Nhập tọa độ (x1, y1) và (x2, y2). Tính khoảng cách giữa chúng.",
      template: "#include <iostream>\n#include <cmath>\n#include <iomanip>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "0 0 3 4", expectedOutput: "5.00" }
      ],
      solution: "#include <iostream>\n#include <cmath>\n#include <iomanip>\nusing namespace std;\n\nint main() {\n    double x1, y1, x2, y2;\n    cin >> x1 >> y1 >> x2 >> y2;\n    double d = sqrt(pow(x2-x1, 2) + pow(y2-y1, 2));\n    cout << fixed << setprecision(2) << d;\n    return 0;\n}"
    }
  ],
  "l3": [
    {
      id: "l3_p1",
      title: "Tính Fibonacci",
      difficulty: "Easy",
      description: "Sử dụng đệ quy để tính số Fibonacci thứ n.",
      template: "#include <iostream>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "5", expectedOutput: "5" }
      ],
      solution: "#include <iostream>\nusing namespace std;\n\nint fibo(int n) {\n    if (n <= 1) return n;\n    return fibo(n-1) + fibo(n-2);\n}\n\nint main() {\n    int n; cin >> n;\n    cout << fibo(n);\n    return 0;\n}"
    },
    {
      id: "l3_p2",
      title: "Tổng từ 1 đến n",
      difficulty: "Easy",
      description: "Tính tổng S = 1 + 2 + ... + n bằng đệ quy.",
      template: "#include <iostream>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "10", expectedOutput: "55" }
      ],
      solution: "#include <iostream>\nusing namespace std;\n\nint sum(int n) {\n    if (n == 1) return 1;\n    return n + sum(n-1);\n}\n\nint main() {\n    int n; cin >> n;\n    cout << sum(n);\n    return 0;\n}"
    },
    {
      id: "l3_p3",
      title: "Tìm GCD",
      difficulty: "Medium",
      description: "Tìm ước chung lớn nhất của a và b bằng đệ quy.",
      template: "#include <iostream>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "12 18", expectedOutput: "6" }
      ]
    },
    {
      id: "l3_p4",
      title: "Lũy thừa x^n",
      difficulty: "Medium",
      description: "Tính x^n bằng đệ quy.",
      template: "#include <iostream>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "2 10", expectedOutput: "1024" }
      ]
    },
    {
      id: "l3_p5",
      title: "Tháp Hà Nội",
      difficulty: "Hard",
      description: "Tính số bước tối thiểu để chuyển n đĩa từ cột A sang cột C.",
      template: "#include <iostream>\n#include <cmath>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "3", expectedOutput: "7" }
      ]
    }
  ],
  "l4": [
    {
      id: "l4_p1",
      title: "Đảo ngược chuỗi",
      difficulty: "Easy",
      description: "Sử dụng stack để đảo ngược chuỗi.",
      template: "#include <iostream>\n#include <stack>\n#include <string>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "hello", expectedOutput: "olleh" }
      ],
      solution: "#include <iostream>\n#include <stack>\n#include <string>\nusing namespace std;\n\nint main() {\n    string s; cin >> s;\n    stack<char> st;\n    for(char c : s) st.push(c);\n    while(!st.empty()) { cout << st.top(); st.pop(); }\n    return 0;\n}"
    },
    {
      id: "l4_p2",
      title: "Chuỗi đối xứng",
      difficulty: "Easy",
      description: "Kiểm tra chuỗi có phải Palindrome không (dùng stack).",
      template: "#include <iostream>\n#include <stack>\n#include <string>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "radar", expectedOutput: "YES" }
      ],
      solution: "#include <iostream>\n#include <stack>\n#include <string>\nusing namespace std;\n\nint main() {\n    string s; cin >> s;\n    stack<char> st;\n    for(char c : s) st.push(c);\n    string rev = \"\";\n    while(!st.empty()) { rev += st.top(); st.pop(); }\n    if (s == rev) cout << \"YES\"; else cout << \"NO\";\n    return 0;\n}"
    },
    {
      id: "l4_p3",
      title: "Dấu ngoặc hợp lệ",
      difficulty: "Medium",
      description: "Kiểm tra dãy ngoặc '()' có hợp lệ không.",
      template: "#include <iostream>\n#include <stack>\n#include <string>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "(())()", expectedOutput: "YES" }
      ],
      solution: "#include <iostream>\n#include <stack>\n#include <string>\nusing namespace std;\n\nint main() {\n    string s; cin >> s;\n    stack<char> st;\n    for(char c : s) {\n        if(c == '(') st.push(c);\n        else {\n            if(st.empty()) { cout << \"NO\"; return 0; }\n            st.pop();\n        }\n    }\n    if(st.empty()) cout << \"YES\"; else cout << \"NO\";\n    return 0;\n}"
    },
    {
      id: "l4_p4",
      title: "Thập phân sang Nhị phân",
      difficulty: "Medium",
      description: "Chuyển số n sang hệ nhị phân dùng stack.",
      template: "#include <iostream>\n#include <stack>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "13", expectedOutput: "1101" }
      ],
      solution: "#include <iostream>\n#include <stack>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n    if(n == 0) { cout << 0; return 0; }\n    stack<int> st;\n    while(n > 0) { st.push(n % 2); n /= 2; }\n    while(!st.empty()) { cout << st.top(); st.pop(); }\n    return 0;\n}"
    },
    {
      id: "l4_p5",
      title: "Giá trị Hậu tố",
      difficulty: "Hard",
      description: "Tính giá trị biểu thức hậu tố đơn giản (chỉ có +, -, *, / và chữ số).",
      template: "#include <iostream>\n#include <stack>\n#include <string>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "23+5*", expectedOutput: "25" }
      ],
      solution: "#include <iostream>\n#include <stack>\n#include <string>\nusing namespace std;\n\nint main() {\n    string s; cin >> s;\n    stack<int> st;\n    for(char c : s) {\n        if(isdigit(c)) st.push(c - '0');\n        else {\n            int v2 = st.top(); st.pop();\n            int v1 = st.top(); st.pop();\n            if(c == '+') st.push(v1 + v2);\n            else if(c == '-') st.push(v1 - v2);\n            else if(c == '*') st.push(v1 * v2);\n            else if(c == '/') st.push(v1 / v2);\n        }\n    }\n    cout << st.top();\n    return 0;\n}"
    }
  ],
  "l5": [
    {
      id: "l5_p1",
      title: "Số nhị phân 1..n",
      difficulty: "Easy",
      description: "Liệt kê n số nhị phân đầu tiên.",
      template: "#include <iostream>\n#include <queue>\n#include <string>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "3", expectedOutput: "1 10 11 " }
      ],
      solution: "#include <iostream>\n#include <queue>\n#include <string>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n    queue<string> q;\n    q.push(\"1\");\n    while(n--) {\n        string s = q.front(); q.pop();\n        cout << s << \" \";\n        q.push(s + \"0\");\n        q.push(s + \"1\");\n    }\n    return 0;\n}"
    },
    {
      id: "l5_p2",
      title: "Đảo k phần tử đầu",
      difficulty: "Easy",
      description: "Đảo ngược k phần tử đầu tiên của hàng đợi.",
      template: "#include <iostream>\n#include <queue>\n#include <stack>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "5 3\n1 2 3 4 5", expectedOutput: "3 2 1 4 5 " }
      ],
      solution: "#include <iostream>\n#include <queue>\n#include <stack>\nusing namespace std;\n\nint main() {\n    int n, k; cin >> n >> k;\n    queue<int> q; stack<int> st;\n    for(int i=0; i<n; i++) { int x; cin >> x; q.push(x); }\n    for(int i=0; i<k; i++) { st.push(q.front()); q.pop(); }\n    while(!st.empty()) { q.push(st.top()); st.pop(); }\n    for(int i=0; i<n-k; i++) { q.push(q.front()); q.pop(); }\n    while(!q.empty()) { cout << q.front() << \" \"; q.pop(); }\n    return 0;\n}"
    },
    {
      id: "l5_p3",
      title: "Số 0 và 9",
      difficulty: "Medium",
      description: "Tìm số nhỏ nhất chỉ chứa 0 và 9 chia hết cho n.",
      template: "#include <iostream>\n#include <queue>\n#include <string>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "7", expectedOutput: "9009" }
      ],
      solution: "#include <iostream>\n#include <queue>\n#include <string>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n    queue<string> q;\n    q.push(\"9\");\n    while(!q.empty()) {\n        string s = q.front(); q.pop();\n        long long val = stoll(s);\n        if(val % n == 0) { cout << s; return 0; }\n        q.push(s + \"0\");\n        q.push(s + \"9\");\n    }\n    return 0;\n}"
    },
    {
      id: "l5_p4",
      title: "BFS cơ bản",
      difficulty: "Medium",
      description: "Duyệt BFS từ đỉnh 1 của đồ thị.",
      template: "#include <iostream>\n#include <vector>\n#include <queue>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "3 2\n1 2\n1 3", expectedOutput: "1 2 3 " }
      ]
    },
    {
      id: "l5_p5",
      title: "Đường đi ngắn nhất",
      difficulty: "Hard",
      description: "Tìm số bước ngắn nhất từ (0,0) đến (n-1, m-1) trong ma trận 0-1 (1 là vật cản).",
      template: "#include <iostream>\n#include <vector>\n#include <queue>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "3 3\n0 0 0\n1 1 0\n0 0 0", expectedOutput: "4" }
      ]
    }
  ],
  "l2": [
    {
      id: "l2_p1",
      title: "Binary Search cơ bản",
      difficulty: "Easy",
      description: "Tìm vị trí x trong mảng sắp xếp.",
      template: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "5 7\n1 3 5 7 9", expectedOutput: "3" }
      ],
      solution: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n, x; cin >> n >> x;\n    vector<int> a(n);\n    for(int i=0; i<n; i++) cin >> a[i];\n    int l = 0, r = n - 1, ans = -1;\n    while(l <= r) {\n        int m = l + (r - l) / 2;\n        if(a[m] == x) { ans = m; break; }\n        if(a[m] < x) l = m + 1; else r = m - 1;\n    }\n    cout << ans;\n    return 0;\n}"
    },
    {
      id: "l2_p2",
      title: "Vị trí đầu tiên",
      difficulty: "Easy",
      description: "Tìm vị trí xuất hiện đầu tiên của x.",
      template: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "5 3\n1 3 3 3 5", expectedOutput: "1" }
      ]
    },
    {
      id: "l2_p3",
      title: "Căn bậc hai",
      difficulty: "Medium",
      description: "Tìm phần nguyên của căn bậc hai của n.",
      template: "#include <iostream>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "10", expectedOutput: "3" }
      ]
    },
    {
      id: "l2_p4",
      title: "Mảng xoay",
      difficulty: "Medium",
      description: "Tìm phần tử nhỏ nhất trong mảng đã sắp xếp bị xoay vòng.",
      template: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "5\n4 5 1 2 3", expectedOutput: "1" }
      ]
    },
    {
      id: "l2_p5",
      title: "Chia kẹo",
      difficulty: "Hard",
      description: "Cho n túi kẹo, túi i có a[i] viên. Chia kẹo cho m người sao cho người nhận nhiều nhất là ít nhất. In ra số kẹo đó.",
      template: "#include <iostream>\n#include <vector>\n#include <numeric>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "4 2\n10 20 30 40", expectedOutput: "60" }
      ]
    }
  ],
  "l7": [
    {
      id: "l7_p1",
      title: "Sắp xếp mảng số nguyên",
      difficulty: "Easy",
      description: "Sử dụng thuật toán Bubble Sort để sắp xếp mảng n số nguyên tăng dần.",
      template: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "5\n5 1 4 2 8", expectedOutput: "1 2 4 5 8 " }
      ],
      solution: "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n    vector<int> a(n);\n    for(int i=0; i<n; i++) cin >> a[i];\n    for(int i=0; i<n-1; i++) {\n        for(int j=0; j<n-i-1; j++) {\n            if(a[j] > a[j+1]) swap(a[j], a[j+1]);\n        }\n    }\n    for(int x : a) cout << x << \" \";\n    return 0;\n}"
    },
    {
      id: "l7_p2",
      title: "Số lần hoán đổi",
      difficulty: "Easy",
      description: "Đếm số lần hoán đổi trong Bubble Sort.",
      template: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "5\n5 1 4 2 8", expectedOutput: "4" }
      ]
    },
    {
      id: "l7_p3",
      title: "Bubble Sort tối ưu",
      difficulty: "Medium",
      description: "Dừng thuật toán nếu mảng đã được sắp xếp.",
      template: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "3\n1 2 3", expectedOutput: "1 2 3 " }
      ]
    },
    {
      id: "l7_p4",
      title: "Sắp xếp chuỗi",
      difficulty: "Medium",
      description: "Sắp xếp các ký tự trong chuỗi theo thứ tự từ điển.",
      template: "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "cba", expectedOutput: "abc" }
      ]
    },
    {
      id: "l7_p5",
      title: "Sắp xếp theo tổng chữ số",
      difficulty: "Hard",
      description: "Sắp xếp mảng sao cho số có tổng chữ số nhỏ hơn đứng trước.",
      template: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "3\n15 20 11", expectedOutput: "20 11 15 " }
      ]
    }
  ],
  "l12": [
    {
      id: "l12_p1",
      title: "Duyệt DFS",
      difficulty: "Medium",
      description: "Cho đồ thị vô hướng n đỉnh, m cạnh. Duyệt DFS từ đỉnh 1 và in thứ tự các đỉnh được thăm.",
      template: "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "3 2\n1 2\n1 3", expectedOutput: "1 2 3 " }
      ]
    },
    {
      id: "l12_p2",
      title: "Thành phần liên thông",
      difficulty: "Medium",
      description: "Đếm số thành phần liên thông của đồ thị.",
      template: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "5 3\n1 2\n3 4\n4 5", expectedOutput: "2" }
      ]
    },
    {
      id: "l12_p3",
      title: "Kiểm tra đường đi",
      difficulty: "Medium",
      description: "Kiểm tra có đường đi từ s đến t không.",
      template: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "4 2 1 4\n1 2\n2 3", expectedOutput: "NO" }
      ]
    },
    {
      id: "l12_p4",
      title: "Tìm chu trình",
      difficulty: "Hard",
      description: "Kiểm tra đồ thị vô hướng có chu trình không.",
      template: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "3 3\n1 2\n2 3\n3 1", expectedOutput: "YES" }
      ]
    },
    {
      id: "l12_p5",
      title: "Đỉnh phát hiện",
      difficulty: "Hard",
      description: "Tìm số lượng đỉnh khớp (articulation points) của đồ thị.",
      template: "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "5 5\n1 2\n1 3\n3 2\n3 4\n4 5", expectedOutput: "2" }
      ]
    }
  ],
  "l8": [
    {
      id: "l8_p1",
      title: "Selection Sort cơ bản",
      difficulty: "Easy",
      description: "Sắp xếp mảng n số nguyên tăng dần bằng Selection Sort.",
      template: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [{ input: "5\n5 1 4 2 8", expectedOutput: "1 2 4 5 8 " }]
    },
    {
      id: "l8_p2",
      title: "Vị trí nhỏ nhất",
      difficulty: "Easy",
      description: "Tìm vị trí của phần tử nhỏ nhất trong đoạn [k, n-1].",
      template: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [{ input: "5 2\n5 1 4 2 8", expectedOutput: "3" }]
    },
    {
      id: "l8_p3",
      title: "Selection Sort giảm dần",
      difficulty: "Medium",
      description: "Sắp xếp mảng giảm dần bằng Selection Sort.",
      template: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [{ input: "5\n1 2 3 4 5", expectedOutput: "5 4 3 2 1 " }]
    },
    {
      id: "l8_p4",
      title: "Sắp xếp phân số",
      difficulty: "Medium",
      description: "Sắp xếp danh sách phân số a/b tăng dần.",
      template: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [{ input: "2\n1 2\n1 3", expectedOutput: "1/3 1/2 " }]
    },
    {
      id: "l8_p5",
      title: "K phần tử nhỏ nhất",
      difficulty: "Hard",
      description: "Tìm k phần tử nhỏ nhất trong mảng bằng cách chạy k bước của Selection Sort.",
      template: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [{ input: "5 2\n5 4 3 2 1", expectedOutput: "1 2 " }]
    }
  ],
  "l10": [
    {
      id: "l10_p1",
      title: "Prefix Sum cơ bản",
      difficulty: "Easy",
      description: "Tính mảng cộng dồn P của mảng A.",
      template: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [{ input: "4\n1 2 3 4", expectedOutput: "1 3 6 10 " }]
    },
    {
      id: "l10_p2",
      title: "Truy vấn tổng đoạn",
      difficulty: "Easy",
      description: "Cho mảng A và Q truy vấn (L, R). Tính tổng A[L..R].",
      template: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [{ input: "5 1\n1 2 3 4 5\n1 3", expectedOutput: "9" }]
    },
    {
      id: "l10_p3",
      title: "Số lượng số chẵn",
      difficulty: "Medium",
      description: "Dùng Prefix Sum để đếm số lượng số chẵn trong đoạn [L, R].",
      template: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [{ input: "5 1\n1 2 3 4 5\n1 4", expectedOutput: "2" }]
    },
    {
      id: "l10_p4",
      title: "Prefix Sum 2D",
      difficulty: "Hard",
      description: "Tính tổng hình chữ nhật con trong ma trận n x m.",
      template: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [{ input: "2 2\n1 2\n3 4\n1 1 2 2", expectedOutput: "10" }]
    },
    {
      id: "l10_p5",
      title: "Đoạn con tổng bằng K",
      difficulty: "Hard",
      description: "Tìm số lượng đoạn con [i, j] có tổng bằng K.",
      template: "#include <iostream>\n#include <vector>\n#include <map>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [{ input: "5 3\n1 2 3 -3 3", expectedOutput: "3" }]
    }
  ],
  "l11": [
    {
      id: "l11_p1",
      title: "Đếm số lần xuất hiện",
      difficulty: "Easy",
      description: "Đếm số lần xuất hiện của x trong mảng.",
      template: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [{ input: "5 1\n1 2 1 3 1", expectedOutput: "3" }]
    },
    {
      id: "l11_p2",
      title: "Phần tử xuất hiện nhiều nhất",
      difficulty: "Easy",
      description: "Tìm phần tử xuất hiện nhiều nhất trong mảng.",
      template: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [{ input: "5\n1 2 2 3 1", expectedOutput: "1" }]
    },
    {
      id: "l11_p3",
      title: "Đếm ký tự",
      difficulty: "Medium",
      description: "Đếm số lần xuất hiện của mỗi ký tự 'a'-'z' trong chuỗi.",
      template: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [{ input: "hello", expectedOutput: "e:1 h:1 l:2 o:1 " }]
    },
    {
      id: "l11_p4",
      title: "Số lần xuất hiện duy nhất",
      difficulty: "Medium",
      description: "Liệt kê các số chỉ xuất hiện đúng 1 lần trong mảng.",
      template: "#include <iostream>\n#include <vector>\n#include <map>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [{ input: "5\n1 2 3 2 1", expectedOutput: "3" }]
    },
    {
      id: "l11_p5",
      title: "Anagram",
      difficulty: "Hard",
      description: "Kiểm tra hai chuỗi có phải là Anagram của nhau không (dùng mảng đếm).",
      template: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [{ input: "listen silent", expectedOutput: "YES" }]
    }
  ],
  "l13": [
    {
      id: "l13_p1",
      title: "Duyệt BFS",
      difficulty: "Medium",
      description: "Duyệt BFS từ đỉnh 1 của đồ thị vô hướng.",
      template: "#include <iostream>\n#include <vector>\n#include <queue>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [{ input: "3 2\n1 2\n1 3", expectedOutput: "1 2 3 " }]
    },
    {
      id: "l13_p2",
      title: "Khoảng cách ngắn nhất",
      difficulty: "Medium",
      description: "Tìm khoảng cách ngắn nhất (số cạnh) từ đỉnh s đến t.",
      template: "#include <iostream>\n#include <vector>\n#include <queue>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [{ input: "4 3 1 4\n1 2\n2 3\n3 4", expectedOutput: "3" }]
    },
    {
      id: "l13_p3",
      title: "BFS trên lưới",
      difficulty: "Medium",
      description: "Tìm số bước ngắn nhất từ (0,0) đến (x,y) trên lưới ô vuông.",
      template: "#include <iostream>\n#include <vector>\n#include <queue>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [{ input: "3 3 2 2", expectedOutput: "4" }]
    },
    {
      id: "l13_p4",
      title: "Kiểm tra đồ thị hai phía",
      difficulty: "Hard",
      description: "Dùng BFS để kiểm tra đồ thị có phải Bipartite không.",
      template: "#include <iostream>\n#include <vector>\n#include <queue>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [{ input: "3 3\n1 2\n2 3\n3 1", expectedOutput: "NO" }]
    },
    {
      id: "l13_p5",
      title: "Đường đi trong mê cung",
      difficulty: "Hard",
      description: "Tìm đường đi ngắn nhất trong mê cung có vật cản.",
      template: "#include <iostream>\n#include <vector>\n#include <queue>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [{ input: "3 3\n0 0 0\n1 1 0\n0 0 0", expectedOutput: "4" }]
    }
  ]
};


const generatePractices = (lessonId: string, title: string): Practice[] => {
  if (ALL_PRACTICES[lessonId]) return ALL_PRACTICES[lessonId];
  
  const difficulties: Difficulty[] = ['Easy', 'Medium', 'Hard'];
  return difficulties.map((diff, i) => ({
    id: `${lessonId}_p${i + 1}`,
    title: `${title} - Thử thách ${i + 1}`,
    difficulty: diff,
    description: `Thử thách ${diff} về ${title}. Hãy áp dụng kiến thức đã học để giải quyết bài toán này.`,
    template: "// Viết code của bạn ở đây\n#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    return 0;\n}",
    testCases: [
      { input: "1", expectedOutput: "1" }
    ]
  }));
};

const generateQuizzes = (lessonId: string, title: string): Quiz[] => {
  const genericQuizzes: Record<string, Quiz[]> = {
    "l1": [
      {
        id: "l1_q1",
        question: "Kiểu dữ liệu nào dùng để lưu trữ số nguyên trong C++?",
        options: ["int", "double", "char", "bool"],
        answerIndex: 0
      },
      {
        id: "l1_q2",
        question: "Khai báo 'double x = 5.5;' có ý nghĩa gì?",
        options: ["Lưu số nguyên 5", "Lưu số thực 5.5", "Lưu ký tự '5'", "Lỗi cú pháp"],
        answerIndex: 1
      }
    ],
    "l2": [
      {
        id: "l2_q1",
        question: "Binary Search yêu cầu mảng phải như thế nào?",
        options: ["Đã sắp xếp", "Chưa sắp xếp", "Có số âm", "Rỗng"],
        answerIndex: 0
      }
    ]
  };

  if (genericQuizzes[lessonId]) return genericQuizzes[lessonId];

  return Array.from({ length: 3 }, (_, i) => ({
    id: `${lessonId}_q${i + 1}`,
    type: "multiple-choice",
    question: `Câu hỏi ${i + 1} về ${title}: Đâu là đặc điểm quan trọng nhất của thuật toán này?`,
    options: [
      "Tốc độ xử lý nhanh (O(log N) hoặc O(N)).",
      "Dễ cài đặt nhưng chạy chậm.",
      "Chỉ dùng được cho mảng nhỏ.",
      "Không yêu cầu bộ nhớ bổ sung."
    ],
    answerIndex: 0
  }));
};

export const ALL_LESSONS: Lesson[] = [
  {
    id: "l1",
    title: "Biến và Kiểu dữ liệu",
    category: "C++ BASIC",
    content: {
      story: "Chào mừng bạn đến với vương quốc C++ đầy quyền năng! Hãy tưởng tượng bạn đang là một kiến trúc sư vĩ đại, đang thiết kế một tòa lâu đài thông minh bằng những khối gạch có khả năng ghi nhớ. C++ không chỉ đơn thuần là một ngôn ngữ lập trình khô khan, mà nó là 'ngôn ngữ của những hệ thống khổng lồ', nơi bạn nắm giữ chìa khóa để điều khiển máy tính đến từng chi tiết nhỏ nhất. Trong thế giới công nghệ, C++ được tôn vinh là 'Vua của các ngôn ngữ' bởi sức mạnh khủng khiếp và tốc độ xử lý nhanh như chớp mà hiếm có ngôn ngữ nào bì kịp. Học C++ giống như việc bạn học cách chế tạo động cơ cho một chiếc siêu xe, giúp bạn hiểu thấu đáo mọi ngóc ngách vận hành bên dưới lớp vỏ bóng bẩy của các phần mềm hiện đại ngày nay.",
      concept: "C++ là một ngôn ngữ lập trình 'bậc trung' vô cùng đặc biệt, nó là sự kết hợp hoàn hảo giữa tính linh hoạt, dễ viết của các ngôn ngữ bậc cao và khả năng can thiệp sâu vào phần cứng của các ngôn ngữ bậc thấp. Ngôn ngữ này được cha đẻ Bjarne Stroustrup tạo ra với mục tiêu mang lại hiệu suất tối đa cho máy tính. Chính vì vậy, C++ là linh hồn của những trò chơi 3D đồ họa đỉnh cao (như Unreal Engine), là nền tảng của các hệ điều hành phổ biến (Windows, macOS) và thậm chí là bộ não điều khiển các tàu vũ trụ tối tân của NASA. Khi bạn bắt đầu học C++, bạn không chỉ học cách viết mã, mà bạn đang học cách quản lý tài nguyên máy tính một cách thông minh và tối ưu nhất. Đây là bước đệm quan trọng nhất để bạn trở thành một lập trình viên chuyên nghiệp, có tư duy logic sắc bén và khả năng giải quyết các bài toán phức tạp trong thực tế.",
      example: "int age = 20; // Lưu trữ tuổi của bạn (số nguyên)\ndouble pi = 3.14159; // Lưu số Pi (số thực có độ chính xác cao)\nchar grade = 'A'; // Lưu điểm chữ của bạn (ký tự đơn)\nbool isCoding = true; // Lưu trạng thái đang học (đúng hoặc sai)\nstring name = \"C++ Master\"; // Lưu tên của bạn (chuỗi ký tự)",
      idea: "Hãy coi một chương trình C++ giống như một bản hướng dẫn nấu ăn cực kỳ chi tiết và khoa học. Dòng lệnh '#include' chính là bước chuẩn bị nguyên liệu, giúp bạn lấy các công cụ cần thiết từ 'siêu thị thư viện' của máy tính. Hàm 'int main()' đóng vai trò như một bếp trưởng tài ba, nơi mọi hoạt động nấu nướng chính thức bắt đầu và được thực hiện theo trình tự. Lệnh 'std::cout' là cách chúng ta trình bày món ăn thơm ngon ra đĩa để thực khách (người dùng) có thể thưởng thức và đánh giá. Mỗi biến trong chương trình giống như một chiếc hộp đựng gia vị được dán nhãn rõ ràng, giúp bếp trưởng không bao giờ nhầm lẫn giữa muối, đường hay tiêu trong quá trình chế biến món ăn.",
      code: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int soldiers = 100; // Số lượng binh lính trong quân đội\n    double power = 95.5; // Chỉ số sức mạnh trung bình\n    char rank = 'S'; // Xếp hạng của quân đoàn\n    \n    cout << \"--- THÔNG TIN QUÂN ĐOÀN ---\" << endl;\n    cout << \"Số lượng binh lính: \" << soldiers << \" người\" << endl;\n    cout << \"Chỉ số sức mạnh: \" << power << \"%\" << endl;\n    cout << \"Xếp hạng: Loại \" << rank << endl;\n    \n    return 0;\n}",
      output: "--- THÔNG TIN QUÂN ĐOÀN ---\nSố lượng binh lính: 100 người\nChỉ số sức mạnh: 95.5%\nXếp hạng: Loại S",
      explanation: "Trong C++, mọi hành trình đều bắt đầu từ hàm 'main' - đây là trái tim của chương trình. Dòng '#include <iostream>' là lời chào đầu tiên, cho phép máy tính hiểu các lệnh nhập và xuất dữ liệu cơ bản. Lệnh 'cout' (viết tắt của Character Output) là công cụ để chúng ta trò chuyện với người dùng bằng cách in thông tin ra màn hình đen. Ký hiệu 'endl' giúp chúng ta xuống dòng, tạo nên một giao diện gọn gàng và dễ nhìn hơn cho người sử dụng. Các kiểu dữ liệu như 'int' dành cho các con số nguyên vẹn, 'double' dành cho các con số có phần thập phân lẻ, và 'char' dành cho các ký tự đơn lẻ. Việc chọn đúng kiểu dữ liệu giúp máy tính tiết kiệm bộ nhớ và xử lý các phép toán một cách chính xác nhất có thể.",
      simpleExplanation: "Hãy tưởng tượng C++ giống như một bộ đồ chơi Lego khổng lồ với hàng tỷ mảnh ghép đa dạng. Bạn có thể xây dựng bất cứ thứ gì mình thích, từ một chiếc xe đua nhỏ xíu cho đến một thành phố tương lai tráng lệ, miễn là bạn biết cách lắp ghép chúng lại. Biến trong lập trình chính là những chiếc hộp nhựa để bạn phân loại và cất giữ các mảnh Lego theo màu sắc hoặc kích thước để khi cần có thể lấy ra dùng ngay. Kiểu dữ liệu giống như nhãn dán trên hộp: hộp đựng gạch đỏ, hộp đựng bánh xe, hộp đựng người máy. Nếu bạn bỏ nhầm bánh xe vào hộp đựng gạch, bạn sẽ gặp khó khăn khi lắp ráp, và máy tính cũng vậy, nó cần sự ngăn nắp và chính xác tuyệt đối từ bạn.",
      whenToUse: "Bạn nên sử dụng C++ khi dự án của bạn đòi hỏi tốc độ xử lý cực nhanh và hiệu suất tối ưu, ví dụ như các trò chơi hành động nhịp độ cao hoặc phần mềm xử lý video chuyên nghiệp. Ngoài ra, C++ là lựa chọn hàng đầu cho các hệ thống nhúng trong robot, thiết bị y tế, hoặc các ứng dụng tài chính cần xử lý hàng triệu giao dịch chỉ trong một giây. Nếu bạn muốn xây dựng các công cụ đồ họa nặng, hệ điều hành, hoặc các trình duyệt web hiện đại như Chrome, C++ chính là 'vũ khí' mạnh nhất mà bạn có. Nó cũng cực kỳ hữu ích trong các cuộc thi lập trình thi đấu (Competitive Programming) vì khả năng thực thi mã nguồn nhanh chóng giúp bạn vượt qua các giới hạn về thời gian của bài toán.",
      commonMistakes: "1. Quên dấu chấm phẩy (;) ở cuối mỗi câu lệnh - đây là 'cơn ác mộng' phổ biến nhất khiến chương trình không thể chạy được!\n2. Viết sai tên các lệnh cơ bản, ví dụ như viết 'count' thay vì 'cout' hoặc 'cin' thành 'can'.\n3. Quên khai báo thư viện '#include <iostream>' ở đầu file, khiến máy tính không nhận diện được các lệnh in ra màn hình.\n4. Đặt tên biến bắt đầu bằng số hoặc chứa các ký tự đặc biệt không hợp lệ (như @, #, $).\n5. Sử dụng biến khi chưa gán giá trị ban đầu cho nó, dẫn đến việc máy tính in ra những con số 'rác' không mong muốn.",
      quickTips: "Luôn ghi nhớ: Dấu chấm phẩy (;) trong C++ quan trọng giống như dấu chấm kết thúc câu trong văn bản vậy, thiếu nó là máy tính sẽ 'giận dỗi' ngay! Hãy tập thói quen đặt tên biến thật ý nghĩa và dễ hiểu, ví dụ dùng 'soLuongTao' thay vì chỉ dùng chữ 'x' đơn điệu. Điều này giúp bạn và đồng đội dễ dàng đọc lại mã nguồn sau này mà không phải vò đầu bứt tai suy nghĩ. Ngoài ra, hãy luôn thụt lề code (indentation) một cách ngay ngắn để cấu trúc chương trình trông chuyên nghiệp và dễ kiểm soát lỗi hơn.",
      steps: [
        { line: 1, explanation: "Bao gồm thư viện iostream để nhập xuất dữ liệu." },
        { line: 5, explanation: "Khai báo biến số nguyên 'soldiers' và gán giá trị 100.", variables: { soldiers: "100" } },
        { line: 6, explanation: "Khai báo biến số thực 'power' và gán giá trị 95.5.", variables: { power: "95.5" } },
        { line: 7, explanation: "In thông báo và giá trị của biến soldiers ra màn hình." }
      ]
    },
    quizzes: generateQuizzes("l1", "Biến"),
    practices: generatePractices("l1", "Biến")
  },
  {
    id: "l14",
    title: "Vòng lặp (Loops)",
    category: "LOOPS",
    content: {
      story: "Hãy tưởng tượng bạn bị thầy giáo phạt phải chép phạt 100 lần câu: 'Em hứa sẽ luôn làm bài tập đầy đủ và không đi học muộn'. Thay vì phải ngồi mỏi nhừ tay để viết từng chữ một, bạn là một thiên tài cơ khí và đã chế tạo ra một con robot thông minh có cánh tay máy cực kỳ linh hoạt. Bạn chỉ cần lập trình cho nó một lần duy nhất, và con robot sẽ miệt mài thực hiện hành động chép phạt đó lặp đi lặp lại một cách chính xác tuyệt đối cho đến khi đủ 100 tờ giấy thì mới dừng lại. Trong thế giới lập trình, vòng lặp chính là con robot cần mẫn đó, giúp bạn tiết kiệm hàng giờ đồng hồ làm những công việc nhàm chán và lặp đi lặp lại, để bạn có thời gian tập trung vào những sáng tạo thú vị hơn.",
      concept: "Vòng lặp là một cấu trúc điều khiển cực kỳ mạnh mẽ trong lập trình, cho phép chúng ta thực hiện một đoạn mã cụ thể nhiều lần mà không cần phải viết lại đoạn mã đó một cách thủ công. Trong C++, có ba loại vòng lặp phổ biến nhất mà bạn sẽ thường xuyên sử dụng: vòng lặp 'for' (thường dùng khi bạn đã biết chính xác số lần cần lặp), vòng lặp 'while' (dùng khi bạn muốn lặp cho đến khi một điều kiện nào đó không còn đúng nữa), và vòng lặp 'do-while' (tương tự như while nhưng đảm bảo đoạn mã sẽ được thực hiện ít nhất một lần). Việc sử dụng vòng lặp không chỉ giúp mã nguồn của bạn trở nên ngắn gọn, súc tích hơn mà còn giúp chương trình xử lý được những tập dữ liệu khổng lồ chỉ trong tích tắc, điều mà con người không thể làm thủ công được.",
      example: "for(int i = 1; i <= 10; i++) {\n    cout << \"Vòng chạy thứ \" << i << endl;\n}",
      idea: "Ý tưởng cốt lõi của vòng lặp là tự động hóa các công việc có tính chất chu kỳ hoặc lặp lại theo một quy luật nhất định. Hãy coi nó như một chiếc đồng hồ luôn quay đều các kim, hoặc một vận động viên chạy bền luôn lặp lại các bước chạy cho đến khi chạm vạch đích. Trong lập trình, chúng ta thiết lập một 'điều kiện dừng' thông minh để vòng lặp biết khi nào công việc đã hoàn thành và cần phải kết thúc. Nếu không có điều kiện dừng này, vòng lặp sẽ chạy mãi mãi, tiêu tốn tài nguyên máy tính và khiến chương trình bị treo, giống như một con robot bị hỏng cảm biến và cứ đâm đầu vào tường không ngừng nghỉ.",
      code: "#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << \"Bắt đầu đếm ngược để phóng tên lửa:\" << endl;\n    for(int i = 5; i >= 1; i--) {\n        cout << i << \"... \";\n    }\n    cout << \"PHÓNG!\" << endl;\n    return 0;\n}",
      output: "Bắt đầu đếm ngược để phóng tên lửa:\n5... 4... 3... 2... 1... PHÓNG!",
      explanation: "Trong ví dụ vòng lặp 'for' ở trên, chúng ta có 3 thành phần quan trọng nằm trong dấu ngoặc đơn: khởi tạo (int i = 5) xác định điểm bắt đầu, điều kiện (i >= 1) xác định khi nào vòng lặp còn được phép chạy, và bước nhảy (i--) xác định cách thay đổi biến đếm sau mỗi lần lặp. Cứ sau mỗi lượt chạy, giá trị của i sẽ giảm đi 1 đơn vị, và máy tính sẽ kiểm tra lại điều kiện xem i còn lớn hơn hoặc bằng 1 hay không. Nếu điều kiện vẫn đúng, đoạn mã bên trong dấu ngoặc nhọn sẽ tiếp tục được thực thi. Quá trình này diễn ra liên tục cho đến khi i trở thành 0, lúc này điều kiện (0 >= 1) là sai, vòng lặp sẽ kết thúc và chương trình sẽ thực hiện lệnh in chữ 'PHÓNG!' ra màn hình.",
      simpleExplanation: "Vòng lặp giống như việc bạn đang tham gia một cuộc thi chạy quanh sân vận động. Bạn bắt đầu ở vạch xuất phát (khởi tạo), mỗi khi chạy hết một vòng, bạn sẽ tự đếm thêm một số vào danh sách của mình (bước nhảy). Bạn sẽ tiếp tục chạy miệt mài như vậy cho đến khi bạn nghe thấy tiếng còi báo hiệu đã đủ số vòng mà ban tổ chức yêu cầu (điều kiện dừng). Thay vì phải gọi tên từng vòng chạy một cách mệt mỏi, bạn chỉ cần nhớ quy luật: 'Chạy cho đến khi đủ 10 vòng thì nghỉ'. Đó chính là cách vòng lặp giúp máy tính làm việc hiệu quả mà không bao giờ phàn nàn về sự nhàm chán của công việc.",
      whenToUse: "Bạn nên sử dụng vòng lặp bất cứ khi nào bạn thấy mình đang viết đi viết lại một đoạn mã tương tự nhau nhiều lần, hoặc khi bạn cần duyệt qua một danh sách dài các phần tử (như danh sách học sinh trong một lớp). Vòng lặp cũng cực kỳ hữu ích trong việc tính toán các dãy số toán học phức tạp, tạo ra các hiệu ứng chuyển động lặp lại trong trò chơi điện tử, hoặc xử lý các yêu cầu từ người dùng cho đến khi họ muốn thoát chương trình. Trong xử lý dữ liệu lớn, vòng lặp là công cụ không thể thiếu để tìm kiếm, sắp xếp và phân tích thông tin một cách tự động và nhanh chóng, giúp biến những công việc tốn hàng ngày trời của con người thành những tác vụ chỉ mất vài mili giây của máy tính.",
      commonMistakes: "1. Lỗi vòng lặp vô tận: Đây là lỗi nghiêm trọng nhất khi bạn quên không cập nhật biến đếm hoặc đặt điều kiện dừng luôn luôn đúng, khiến máy tính chạy mãi không ngừng.\n2. Lỗi 'off-by-one': Bạn lặp thừa hoặc thiếu đúng một lần do sử dụng sai dấu so sánh (ví dụ dùng '<' thay vì '<=').\n3. Khai báo biến đếm sai kiểu dữ liệu hoặc nhầm lẫn giữa các biến đếm trong các vòng lặp lồng nhau.\n4. Đặt các lệnh nặng nề không cần thiết bên trong vòng lặp, làm giảm tốc độ xử lý của chương trình một cách đáng kể.\n5. Quên dấu ngoặc nhọn {} khi vòng lặp có nhiều hơn một câu lệnh, dẫn đến việc chỉ có câu lệnh đầu tiên được lặp lại.",
      quickTips: "Hãy luôn kiểm tra kỹ 'điều kiện thoát' của vòng lặp trước khi chạy chương trình để tránh làm treo máy tính của bạn! Một mẹo nhỏ là hãy thử chạy nhẩm trong đầu với một số lần lặp nhỏ (ví dụ 3 lần) để xem logic của bạn có chính xác hay không. Nếu bạn sử dụng vòng lặp 'for', hãy đặt tên biến đếm là 'i', 'j', 'k' theo truyền thống của các lập trình viên để mã nguồn trông chuyên nghiệp và dễ đọc hơn. Đừng quên thụt lề các câu lệnh bên trong vòng lặp để cấu trúc chương trình rõ ràng, giúp bạn dễ dàng tìm ra lỗi nếu có vấn đề phát sinh trong quá trình thực thi mã.",
      steps: [
        { line: 6, explanation: "Bắt đầu vòng lặp từ i = 1." },
        { line: 6, explanation: "Kiểm tra điều kiện i <= 5." },
        { line: 7, explanation: "In giá trị hiện tại của i." },
        { line: 6, explanation: "Tăng i lên 1 đơn vị (i++) và lặp lại." }
      ]
    },
    quizzes: generateQuizzes("l14", "Vòng lặp"),
    practices: generatePractices("l14", "Vòng lặp")
  },
  {
    id: "l15",
    title: "Mảng (Arrays)",
    category: "ARRAYS",
    content: {
      story: "Hãy tưởng tượng bạn có 10 người bạn thân và bạn muốn ghi nhớ điểm số kiểm tra của tất cả họ để so sánh. Thay vì phải tạo ra 10 chiếc hộp riêng lẻ rắc rối và khó quản lý, bạn quyết định mua một chiếc tủ gỗ lớn có đúng 10 ngăn kéo được đánh số thứ tự từ 0 đến 9 một cách ngăn nắp. Chiếc tủ gỗ thông minh đó chính là hình ảnh đại diện cho 'Mảng' trong lập trình C++! Mỗi ngăn kéo sẽ cất giữ điểm số của một người bạn, và khi cần xem điểm của ai, bạn chỉ cần nhớ số thứ tự ngăn kéo của người đó. Việc quản lý dữ liệu theo nhóm như thế này giúp chương trình của bạn trở nên gọn gàng, chuyên nghiệp và dễ dàng xử lý hàng loạt thông tin cùng một lúc.",
      concept: "Mảng (Array) là một cấu trúc dữ liệu cơ bản và cực kỳ quan trọng, nó là một tập hợp các phần tử có cùng kiểu dữ liệu được lưu trữ liên tiếp nhau trong bộ nhớ máy tính. Điểm đặc biệt của mảng là tất cả các phần tử đều dùng chung một cái tên duy nhất, và chúng ta phân biệt chúng thông qua một con số gọi là 'chỉ số' (index). Hãy tưởng tượng mảng giống như một dãy nhà liền kề trên cùng một con phố, mỗi ngôi nhà có một số nhà riêng biệt để bưu tá có thể tìm đến chính xác. Trong C++, kích thước của mảng thường được xác định ngay khi bạn khai báo và nó sẽ không thay đổi trong suốt quá trình chương trình chạy. Việc hiểu rõ cách hoạt động của mảng là nền tảng để bạn tiếp cận các cấu trúc dữ liệu phức tạp hơn sau này như Danh sách liên kết hay Cây.",
      example: "int points[5] = {10, 20, 30, 40, 50}; // Khai báo mảng 5 số nguyên\ncout << points[0]; // Truy cập ngăn đầu tiên, kết quả là: 10\npoints[2] = 100; // Thay đổi giá trị ở ngăn thứ 3 thành 100",
      idea: "Ý tưởng chính của mảng là giúp chúng ta quản lý một danh sách các dữ liệu có liên quan mật thiết với nhau một cách khoa học và hiệu quả. Thay vì phải đặt tên cho hàng trăm biến khác nhau (như diem1, diem2, diem3...), chúng ta chỉ cần một cái tên mảng duy nhất và sử dụng vòng lặp để xử lý tất cả chúng chỉ với vài dòng mã. Điều này cực kỳ hữu ích khi bạn cần tính tổng điểm của cả lớp, tìm người có điểm cao nhất, hoặc sắp xếp danh sách học sinh theo thứ tự bảng chữ cái. Mảng giúp biến những công việc quản lý dữ liệu thủ công phức tạp thành những tác vụ tự động hóa mạnh mẽ, giúp chương trình của bạn hoạt động thông minh và chuyên nghiệp hơn rất nhiều.",
      code: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int scores[3] = {95, 88, 72}; // Mảng lưu điểm của 3 học sinh\n    \n    cout << \"--- BẢNG ĐIỂM LỚP HỌC ---\" << endl;\n    cout << \"Học sinh số 1 (ngăn 0): \" << scores[0] << \" điểm\" << endl;\n    cout << \"Học sinh số 2 (ngăn 1): \" << scores[1] << \" điểm\" << endl;\n    cout << \"Học sinh số 3 (ngăn 2): \" << scores[2] << \" điểm\" << endl;\n    \n    return 0;\n}",
      output: "--- BẢNG ĐIỂM LỚP HỌC ---\nHọc sinh số 1 (ngăn 0): 95 điểm\nHọc sinh số 2 (ngăn 1): 88 điểm\nHọc sinh số 3 (ngăn 2): 72 điểm",
      explanation: "Trong ví dụ trên, mảng 'scores' được khai báo để chứa đúng 3 số nguyên. Một quy tắc 'vàng' mà mọi lập trình viên C++ phải thuộc lòng là: Mảng luôn bắt đầu đếm từ vị trí số 0, chứ không phải số 1 như chúng ta thường làm trong đời thực. Vì vậy, phần tử đầu tiên nằm ở scores[0], phần tử thứ hai ở scores[1], và phần tử cuối cùng của mảng có 3 phần tử sẽ nằm ở vị trí scores[2]. Nếu bạn cố gắng truy cập vào scores[3], máy tính sẽ báo lỗi vì ngăn kéo đó không tồn tại trong chiếc tủ bạn đã mua. Việc lưu trữ liên tiếp trong bộ nhớ giúp máy tính truy cập vào bất kỳ phần tử nào của mảng với tốc độ cực nhanh, gần như tức thì, bất kể mảng đó lớn đến mức nào.",
      simpleExplanation: "Mảng giống như một đoàn tàu hỏa dài đang chạy trên đường ray. Mỗi toa tàu là một 'ngăn' chứa một hành khách (dữ liệu) và tất cả các toa tàu này đều thuộc về cùng một đoàn tàu có tên gọi duy nhất. Để tìm một hành khách cụ thể, bạn chỉ cần biết họ đang ngồi ở toa số mấy, bắt đầu đếm từ toa đầu tiên là toa số 0. Nếu đoàn tàu có 10 toa, thì toa cuối cùng sẽ là toa số 9. Hình ảnh đoàn tàu giúp bạn dễ dàng hình dung về tính liên tục và thứ tự của dữ liệu trong mảng: các toa tàu luôn dính chặt vào nhau và không thể tách rời hay thay đổi thứ tự một cách ngẫu nhiên trong suốt hành trình.",
      whenToUse: "Bạn nên sử dụng mảng khi bạn có một danh sách các mục có cùng bản chất và kiểu dữ liệu, ví dụ như danh sách điểm số của học sinh, tọa độ các điểm trong không gian, hoặc các ngày trong một tháng. Mảng là lựa chọn tuyệt vời khi bạn biết trước số lượng phần tử cần lưu trữ và muốn tối ưu hóa tốc độ truy cập dữ liệu. Trong phát triển trò chơi, mảng được dùng để quản lý danh sách kẻ địch trên màn hình, các vật phẩm trong túi đồ của nhân vật, hoặc cấu trúc của bản đồ màn chơi. Ngoài ra, mảng còn là thành phần cốt lõi để xây dựng các cấu trúc dữ liệu phức tạp hơn và thực hiện các thuật toán sắp xếp, tìm kiếm dữ liệu hiệu quả mà bạn sẽ được học ở các bài tiếp theo.",
      commonMistakes: "1. Lỗi 'Array Index Out of Bounds': Đây là lỗi phổ biến nhất khi bạn cố gắng truy cập vào một chỉ số không tồn tại (ví dụ mảng có 5 phần tử nhưng bạn gọi scores[5]).\n2. Quên rằng mảng bắt đầu từ chỉ số 0, dẫn đến việc tính toán sai vị trí các phần tử.\n3. Khai báo mảng với kích thước quá nhỏ so với lượng dữ liệu thực tế cần lưu trữ.\n4. Cố gắng gán cả một mảng này cho một mảng khác bằng dấu bằng (=), điều này không được phép trong C++ tiêu chuẩn.\n5. Không khởi tạo giá trị ban đầu cho mảng, khiến các phần tử chứa những giá trị 'rác' ngẫu nhiên từ bộ nhớ, gây ra những kết quả sai lệch khó lường.",
      quickTips: "Hãy luôn nhớ câu thần chú: 'Bắt đầu từ 0 và kết thúc ở N-1'! Nếu mảng của bạn có 100 phần tử, ngăn kéo cuối cùng chắc chắn là số 99. Một mẹo nhỏ để tránh lỗi là hãy luôn khai báo kích thước mảng bằng một hằng số (const) ở đầu chương trình, giúp bạn dễ dàng thay đổi quy mô dữ liệu sau này chỉ bằng một lần sửa mã. Ngoài ra, khi làm việc với mảng, hãy luôn sử dụng vòng lặp 'for' để duyệt qua các phần tử, điều này giúp mã nguồn của bạn trông chuyên nghiệp, gọn gàng và cực kỳ ít sai sót so với việc viết thủ công từng dòng truy cập phần tử.",
      steps: [
        { line: 5, explanation: "Khai báo mảng scores gồm 3 phần tử.", variables: { "scores[0]": "95", "scores[1]": "88", "scores[2]": "72" } },
        { line: 6, explanation: "Truy cập và in phần tử đầu tiên (vị trí 0)." },
        { line: 7, explanation: "Truy cập và in phần tử cuối cùng (vị trí 2)." }
      ]
    },
    quizzes: generateQuizzes("l15", "Mảng"),
    practices: generatePractices("l15", "Mảng")
  },
  {
    id: "l3",
    title: "Đệ quy (Recursion)",
    category: "C++ BASIC",
    content: {
      story: "Hãy tưởng tượng bạn đang đứng trước một con búp bê Nga Matryoshka vô cùng xinh đẹp. Khi bạn mở con búp bê lớn nhất ra, bên trong lại là một con búp bê nhỏ hơn y hệt, và cứ thế tiếp tục cho đến khi bạn chạm đến con búp bê nhỏ nhất không thể mở thêm được nữa. Đệ quy trong lập trình cũng giống hệt như vậy! Đó là khi một hàm tự gọi lại chính nó để giải quyết một bài toán lớn bằng cách chia nhỏ nó thành những bài toán con có cùng bản chất. Đây là một trong những khái niệm 'hack não' nhưng cũng đầy mê hoặc nhất trong thế giới lập trình, giúp bạn giải quyết những vấn đề phức tạp chỉ bằng vài dòng mã ngắn gọn và tinh tế.",
      concept: "Đệ quy (Recursion) là một kỹ thuật lập trình mà trong đó một hàm tự gọi lại chính nó để thực hiện công việc. Một hàm đệ quy chuẩn luôn phải có hai thành phần bắt buộc: 'Trường hợp cơ sở' (Base Case) - là điểm dừng để hàm không gọi lại chính nó mãi mãi, và 'Bước đệ quy' (Recursive Step) - nơi hàm tự gọi lại mình với một dữ liệu nhỏ hơn hoặc đơn giản hơn. Nếu thiếu điểm dừng, hàm sẽ rơi vào vòng lặp vô tận và làm tràn bộ nhớ máy tính (Stack Overflow). Đệ quy cực kỳ mạnh mẽ khi xử lý các cấu trúc dữ liệu có tính lặp lại như cây, đồ thị hoặc các bài toán toán học như tính giai thừa, dãy số Fibonacci.",
      example: "int factorial(int n) {\n    if (n == 1) return 1; // Điểm dừng (Base Case)\n    return n * factorial(n - 1); // Bước đệ quy\n}",
      idea: "Ý tưởng của đệ quy là 'chia để trị'. Thay vì cố gắng giải quyết một khối lượng công việc khổng lồ ngay lập tức, chúng ta chỉ làm một phần nhỏ và giao phần còn lại cho 'phiên bản khác' của chính mình xử lý. Quá trình này lặp lại cho đến khi công việc trở nên cực kỳ đơn giản (trường hợp cơ sở) thì chúng ta bắt đầu tổng hợp kết quả từ dưới lên trên. Hãy coi nó như việc bạn đang leo xuống một cái hố sâu: bạn cứ đi xuống từng bậc cho đến khi chạm đáy, sau đó bạn nhặt kho báu ở đáy và mang ngược lên từng bậc để trở lại mặt đất với thành quả cuối cùng.",
      code: "#include <iostream>\nusing namespace std;\n\nint factorial(int n) {\n    if (n <= 1) return 1; // Điểm dừng: 0! = 1! = 1\n    return n * factorial(n - 1); // Gọi đệ quy với bài toán nhỏ hơn\n}\n\nint main() {\n    cout << \"5! = \" << factorial(5); // 120\n    return 0;\n}",
      output: "5! = 120",
      explanation: "Trong ví dụ tính giai thừa (5!), hàm sẽ hoạt động như sau: Đầu tiên nó gọi factorial(5), hàm này sẽ chờ kết quả của factorial(4) để nhân với 5. Cứ thế, các lời gọi hàm xếp chồng lên nhau: 5 * (4 * (3 * (2 * 1))). Khi chạm đến factorial(1), nó trả về giá trị 1 ngay lập tức mà không gọi thêm hàm nào nữa. Lúc này, các phép nhân bắt đầu được thực hiện ngược lại từ dưới lên: 2*1=2, 3*2=6, 4*6=24, và cuối cùng là 5*24=120. Đây chính là quá trình 'mở' và 'đóng' các tầng đệ quy để đi đến đáp án cuối cùng một cách logic và khoa học.",
      simpleExplanation: "Đệ quy giống như bộ phim 'Inception' (Kẻ trộm giấc mơ), nơi các nhân vật đi vào một giấc mơ, rồi lại đi vào một giấc mơ bên trong giấc mơ đó. Mỗi tầng giấc mơ có quy luật giống nhau nhưng thời gian và không gian nhỏ dần lại. Để thoát ra ngoài đời thực, họ phải hoàn thành nhiệm vụ ở tầng sâu nhất (điểm dừng) rồi mới có thể 'thức dậy' ngược trở lại từng tầng một. Nếu bạn cứ đi sâu mãi mà không có cách nào thức dậy, bạn sẽ bị kẹt mãi mãi trong cõi hư vô - đó chính là lỗi tràn bộ nhớ trong lập trình khi bạn viết đệ quy sai cách!",
      whenToUse: "Bạn nên sử dụng đệ quy khi bài toán có cấu trúc lặp lại hoặc có thể chia nhỏ thành các bài toán con tương tự, ví dụ như duyệt cây thư mục trên máy tính, giải các bài toán tổ hợp, hoặc các thuật toán tìm kiếm và sắp xếp nâng cao như QuickSort và MergeSort. Đệ quy giúp mã nguồn trông cực kỳ sạch sẽ và sát với tư duy toán học tự nhiên. Tuy nhiên, hãy cẩn thận vì đệ quy thường tốn nhiều bộ nhớ hơn vòng lặp thông thường do phải lưu trữ các tầng lời gọi hàm. Nếu bài toán có thể giải quyết dễ dàng bằng vòng lặp 'for' hoặc 'while' mà không làm code quá phức tạp, thì vòng lặp thường là lựa chọn tối ưu hơn về mặt hiệu suất.",
      commonMistakes: "1. Quên viết trường hợp cơ sở (Base Case): Đây là lỗi phổ biến nhất khiến hàm gọi mãi không dừng và làm sập chương trình.\n2. Viết sai điều kiện dừng khiến hàm không bao giờ chạm tới điểm dừng đó.\n3. Không làm cho dữ liệu nhỏ dần đi sau mỗi bước đệ quy, dẫn đến việc lặp lại cùng một trạng thái mãi mãi.\n4. Sử dụng đệ quy cho các bài toán có quá nhiều tầng (ví dụ n = 1 triệu), gây ra lỗi Stack Overflow do bộ nhớ máy tính không đủ sức chứa.\n5. Tính toán lặp lại cùng một giá trị nhiều lần (như trong bài toán Fibonacci cơ bản), làm chương trình chạy cực kỳ chậm chạp.",
      quickTips: "Mẹo để làm chủ đệ quy là hãy luôn tin tưởng vào hàm của bạn! Khi viết bước đệ quy, hãy giả sử rằng hàm đó đã hoạt động đúng cho các trường hợp nhỏ hơn và tập trung vào việc kết hợp kết quả đó với bước hiện tại. Luôn vẽ sơ đồ 'cây đệ quy' ra giấy để hình dung cách các hàm gọi nhau, điều này sẽ giúp bạn tìm ra lỗi logic cực nhanh. Và cuối cùng, hãy luôn kiểm tra xem liệu có thể tối ưu đệ quy bằng kỹ thuật 'Quy hoạch động' (Dynamic Programming) để tránh tính toán lặp lại, giúp chương trình của bạn chạy nhanh như gió!",
      steps: [
        { line: 5, explanation: "Kiểm tra điểm dừng n=0." },
        { line: 6, explanation: "Gọi lại hàm với n-1." }
      ]
    },
    quizzes: generateQuizzes("l3", "Đệ quy"),
    practices: generatePractices("l3", "Đệ quy")
  },
  {
    id: "l4",
    title: "Ngăn xếp (Stack)",
    category: "DATA STRUCTURES",
    content: {
      story: "Hãy tưởng tượng bạn đang làm việc trong một quán ăn bận rộn và nhiệm vụ của bạn là rửa bát. Khi những chiếc đĩa bẩn được mang vào, bạn chồng chúng lên nhau thành một cột cao. Chiếc đĩa cuối cùng được đặt lên đỉnh chồng đĩa sẽ là chiếc đĩa đầu tiên bạn lấy ra để rửa. Đây chính là nguyên lý hoạt động của 'Ngăn xếp' (Stack) trong lập trình! Trong thế giới máy tính, Stack là một công cụ cực kỳ hữu ích để ghi nhớ các hành động theo thứ tự ngược lại, giúp chúng ta có thể quay lại bước trước đó một cách dễ dàng. Nó giống như một chiếc hộp hẹp mà bạn chỉ có thể lấy đồ vật ra từ phía trên cùng, tạo nên một quy trình làm việc cực kỳ ngăn nắp và khoa học.",
      concept: "Ngăn xếp (Stack) là một cấu trúc dữ liệu hoạt động theo nguyên lý LIFO (Last In, First Out) - nghĩa là 'Vào sau cùng, Ra đầu tiên'. Hãy coi nó như một danh sách đặc biệt mà bạn chỉ được phép thêm phần tử vào đỉnh (gọi là Push) và lấy phần tử ra cũng từ đỉnh (gọi là Pop). Bạn không thể lấy một phần tử ở giữa ngăn xếp mà không lấy hết các phần tử nằm trên nó ra trước. Stack thường được cài đặt bằng mảng hoặc danh sách liên kết và nó là thành phần cốt lõi trong việc quản lý bộ nhớ của máy tính, giúp xử lý các lời gọi hàm đệ quy và quản lý các biến cục bộ một cách hiệu quả.",
      example: "stack<int> s;\ns.push(10); // Thêm 10 vào\ns.push(20); // Thêm 20 vào (giờ 20 ở trên cùng)\ncout << s.top(); // Xem phần tử trên cùng, kết quả: 20\ns.pop(); // Lấy 20 ra",
      idea: "Ý tưởng của Stack là tạo ra một cơ chế lưu trữ có thứ tự ưu tiên cho những gì mới nhất. Hãy nghĩ về nút 'Undo' (Hoàn tác) trong các phần mềm soạn thảo văn bản như Word hay Photoshop: mỗi khi bạn thực hiện một thao tác, nó được 'đẩy' vào một ngăn xếp bí mật. Khi bạn nhấn Ctrl+Z, máy tính sẽ 'lấy' thao tác mới nhất từ đỉnh ngăn xếp ra để hủy bỏ nó. Stack giúp chúng ta quản lý lịch sử hành động một cách hoàn hảo, đảm bảo rằng chúng ta luôn có thể quay ngược thời gian theo đúng trình tự ngược lại với những gì đã xảy ra, mang lại sự an toàn và linh hoạt cho người sử dụng.",
      code: "#include <iostream>\n#include <stack>\nusing namespace std;\n\nint main() {\n    stack<string> history;\n    history.push(\"Trang chủ\");\n    history.push(\"Tin tức\");\n    history.push(\"Chi tiết bài viết\");\n    \n    cout << \"Bạn đang ở: \" << history.top() << endl;\n    \n    history.pop(); // Nhấn nút Back\n    cout << \"Quay lại trang: \" << history.top() << endl;\n    \n    return 0;\n}",
      output: "Bạn đang ở: Chi tiết bài viết\nQuay lại trang: Tin tức",
      explanation: "Trong C++, thư viện '<stack>' cung cấp các hàm quan trọng: 'push()' để thêm phần tử vào đỉnh, 'pop()' để xóa phần tử ở đỉnh, 'top()' để xem giá trị phần tử ở đỉnh mà không xóa nó, và 'empty()' để kiểm tra xem ngăn xếp có đang trống hay không. Việc sử dụng các hàm này giúp chúng ta thao tác với dữ liệu một cách nhất quán và an toàn, tránh việc can thiệp sai lệch vào cấu trúc của ngăn xếp.",
      simpleExplanation: "Stack giống như một ống đựng bóng tennis. Quả bóng nào bạn cho vào cuối cùng sẽ nằm ở trên cùng của ống, và đó cũng là quả bóng duy nhất bạn có thể lấy ra ngay lập tức. Nếu bạn muốn lấy quả bóng nằm ở đáy ống, bạn bắt buộc phải lấy tất cả những quả bóng nằm phía trên nó ra trước. Hình ảnh này giúp bạn ghi nhớ quy luật 'Vào sau - Ra trước' một cách cực kỳ dễ dàng và sinh động, không bao giờ nhầm lẫn với các cấu trúc dữ liệu khác.",
      whenToUse: "Bạn nên sử dụng Stack khi cần quản lý dữ liệu theo thứ tự ngược lại, ví dụ như tính năng 'Undo/Redo', kiểm tra tính hợp lệ của các dấu ngoặc trong biểu thức toán học, hoặc chuyển đổi biểu thức từ dạng trung tố sang hậu tố. Stack cũng là 'xương sống' của trình duyệt web khi quản lý nút Back, và là công cụ không thể thiếu để máy tính thực hiện các thuật toán tìm kiếm theo chiều sâu (DFS) trên đồ thị. Trong lập trình hệ thống, Stack được dùng để lưu trữ các địa chỉ trả về khi gọi hàm, đảm bảo chương trình biết quay lại đúng nơi sau khi một hàm kết thúc công việc của mình.",
      commonMistakes: "1. Lỗi 'Stack Underflow': Cố gắng lấy phần tử ra (pop) hoặc xem phần tử đỉnh (top) khi ngăn xếp đang trống rỗng.\n2. Quên rằng Stack không cho phép truy cập ngẫu nhiên: Bạn không thể dùng chỉ số như s[2] để lấy phần tử ở giữa.\n3. Nhầm lẫn giữa Stack và Queue (Hàng đợi), dẫn đến việc xử lý dữ liệu sai thứ tự ưu tiên.\n4. Không kiểm tra s.empty() trước khi thực hiện các thao tác lấy dữ liệu, gây ra lỗi crash chương trình đột ngột.\n5. Lưu trữ quá nhiều dữ liệu vào Stack trong các vòng lặp vô tận, dẫn đến cạn kiệt bộ nhớ hệ thống.",
      quickTips: "Luôn luôn kiểm tra `!s.empty()` trước khi gọi `s.top()` hoặc `s.pop()` để đảm bảo chương trình của bạn luôn chạy ổn định và không bao giờ bị 'văng' ra ngoài! Hãy tưởng tượng Stack như một người trợ lý trung thành luôn ghi nhớ những gì bạn vừa làm để sẵn sàng giúp bạn quay lại nếu bạn đổi ý. Nếu bạn cần truy cập vào các phần tử ở giữa thường xuyên, có lẽ Stack không phải là lựa chọn đúng đắn, hãy cân nhắc sử dụng Mảng hoặc Vector thay thế nhé!",
      steps: [
        { line: 7, explanation: "Khai báo một ngăn xếp chứa các chuỗi văn bản." },
        { line: 8, explanation: "Thêm 'Trang chủ' vào đáy ngăn xếp." },
        { line: 10, explanation: "Thêm 'Chi tiết bài viết' vào đỉnh ngăn xếp." },
        { line: 12, explanation: "Lấy giá trị ở đỉnh hiện tại (Chi tiết bài viết)." },
        { line: 14, explanation: "Xóa phần tử ở đỉnh (pop), phần tử bên dưới nó sẽ trở thành đỉnh mới." }
      ]
    },
    quizzes: generateQuizzes("l4", "Stack"),
    practices: generatePractices("l4", "Stack")
  },
  {
    id: "l5",
    title: "Hàng đợi (Queue)",
    category: "DATA STRUCTURES",
    content: {
      story: "Hãy tưởng tượng bạn đang đứng xếp hàng chờ mua một ly trà sữa trân châu đường đen cực hot tại một cửa hàng nổi tiếng. Người nào đến trước sẽ được nhân viên phục vụ trước và rời khỏi hàng sớm nhất để thưởng thức đồ uống của mình. Những người đến sau bắt buộc phải đứng vào cuối hàng và kiên nhẫn chờ đợi cho đến khi những người phía trước đã được phục vụ xong. Đây chính là mô hình hoạt động hoàn hảo của 'Hàng đợi' (Queue) trong thế giới lập trình! Hàng đợi giúp máy tính quản lý các công việc theo một trình tự công bằng và minh bạch, đảm bảo rằng mọi yêu cầu đều được xử lý theo đúng thứ tự thời gian mà chúng xuất hiện, không ai có thể 'chen ngang' hay ưu tiên sai quy định.",
      concept: "Hàng đợi (Queue) là một cấu trúc dữ liệu tuyến tính hoạt động theo nguyên tắc FIFO (First In, First Out) - nghĩa là 'Vào đầu tiên, Ra đầu tiên'. Hãy coi nó như một đường ống thông suốt cả hai đầu: dữ liệu đi vào từ một đầu (gọi là Rear hoặc Back) và đi ra từ đầu kia (gọi là Front). Khác với Ngăn xếp (Stack) chỉ có một lối ra vào duy nhất, Hàng đợi tách biệt rõ ràng nơi thêm vào và nơi lấy ra, giúp luồng dữ liệu luôn chuyển động một chiều một cách nhịp nhàng. Queue thường được sử dụng trong các hệ thống cần sự điều phối nhịp nhàng giữa các thành phần có tốc độ xử lý khác nhau, đóng vai trò như một 'vùng đệm' thông minh cho chương trình.",
      example: "queue<string> q;\nq.push(\"A\"); // A vào hàng\nq.push(\"B\"); // B vào hàng sau A\ncout << q.front(); // Xem người đầu hàng, kết quả: A\nq.pop(); // A được phục vụ xong và rời hàng",
      idea: "Ý tưởng cốt lõi của Hàng đợi là duy trì tính công bằng và trật tự trong việc xử lý dữ liệu. Hãy nghĩ về chiếc máy in trong văn phòng của bạn: khi 10 người cùng nhấn nút 'In' một lúc, máy in sẽ không bị rối loạn mà nó sẽ xếp các lệnh in đó vào một hàng đợi bí mật. Lệnh nào đến trước sẽ được in ra trước, lệnh nào đến sau phải chờ đợi. Hàng đợi giúp giải quyết các bài toán về sự chờ đợi và điều phối tài nguyên trong máy tính, đảm bảo rằng hệ thống luôn hoạt động ổn định ngay cả khi có một lượng lớn yêu cầu đổ về cùng một lúc, mang lại trải nghiệm mượt mà cho người dùng cuối.",
      code: "#include <iostream>\n#include <queue>\nusing namespace std;\n\nint main() {\n    queue<string> hangCho;\n    \n    hangCho.push(\"Lệnh in 1\");\n    hangCho.push(\"Lệnh in 2\");\n    hangCho.push(\"Lệnh in 3\");\n    \n    cout << \"Đang xử lý: \" << hangCho.front() << endl;\n    hangCho.pop(); // Xử lý xong lệnh 1\n    \n    cout << \"Lệnh tiếp theo trong hàng: \" << hangCho.front() << endl;\n    return 0;\n}",
      output: "Đang xử lý: Lệnh in 1\nLệnh tiếp theo trong hàng: Lệnh in 2",
      explanation: "Thư viện '<queue>' trong C++ cung cấp các công cụ mạnh mẽ để thao tác với hàng đợi. Lệnh 'push()' giúp chúng ta thêm một phần tử mới vào vị trí cuối cùng của hàng. Lệnh 'front()' cho phép chúng ta nhìn thấy phần tử đang đứng ở vị trí đầu tiên - người sẽ được phục vụ tiếp theo. Lệnh 'pop()' sẽ loại bỏ phần tử ở đầu hàng sau khi công việc với nó đã hoàn thành, làm cho người đứng ngay sau đó tiến lên vị trí dẫn đầu. Ngoài ra, chúng ta còn có lệnh 'back()' để xem ai là người vừa mới gia nhập hàng ở vị trí cuối cùng, giúp việc quản lý luồng dữ liệu trở nên toàn diện và dễ dàng hơn bao giờ hết.",
      simpleExplanation: "Hàng đợi giống như một đoàn người đang xếp hàng mua vé xem phim tại rạp. Ai đến trước thì mua vé trước và vào xem phim trước, ai đến sau thì phải đứng sau cùng của hàng. Không có chuyện người đến sau lại được mua vé trước người đến trước (trừ khi có 'vé ưu tiên' nhưng đó là một loại hàng đợi đặc biệt khác!). Hình ảnh dòng người xếp hàng giúp bạn ghi nhớ quy luật 'Vào trước - Ra trước' một cách tự nhiên và chính xác nhất, giúp bạn phân biệt rõ ràng với cấu trúc 'Vào sau - Ra trước' của Ngăn xếp.",
      whenToUse: "Bạn nên sử dụng Hàng đợi khi cần xử lý các tác vụ theo đúng trình tự thời gian, ví dụ như quản lý các gói tin truyền đi trên mạng, điều phối các tiến trình trong hệ điều hành, hoặc quản lý bộ nhớ đệm (buffer) cho video trực tuyến. Hàng đợi cũng là thành phần không thể thiếu trong thuật toán tìm kiếm theo chiều rộng (BFS) trên đồ thị, giúp chúng ta tìm đường đi ngắn nhất một cách hiệu quả. Trong thực tế, Queue được dùng để xây dựng các hệ thống tin nhắn (Message Queue), quản lý các yêu cầu gửi đến máy chủ (Server Request Handling), hoặc đơn giản là quản lý danh sách phát nhạc (Playlist) trong các ứng dụng nghe nhạc hiện đại.",
      commonMistakes: "1. Nhầm lẫn giữa 'front()' và 'back()': Luôn nhớ rằng dữ liệu được lấy ra từ 'front' chứ không phải 'back'.\n2. Cố gắng lấy phần tử ra (pop) khi hàng đợi đang trống rỗng, dẫn đến lỗi chương trình.\n3. Quên rằng Hàng đợi không cho phép truy cập ngẫu nhiên: Bạn không thể xem người đứng thứ 5 trong hàng mà không lấy 4 người phía trước ra.\n4. Sử dụng sai cấu trúc dữ liệu: Dùng Stack khi bài toán yêu cầu tính công bằng của Hàng đợi.\n5. Không kiểm tra q.empty() trước khi truy cập dữ liệu, gây ra các lỗi không mong muốn khi chương trình vận hành.",
      quickTips: "Hãy luôn nhớ khẩu hiệu: 'Đến trước, phục vụ trước'! Luôn sử dụng lệnh `q.empty()` để kiểm tra xem hàng đợi có còn ai không trước khi gọi `q.front()` hoặc `q.pop()`. Điều này giúp chương trình của bạn luôn hoạt động trơn tru và chuyên nghiệp. Nếu bạn cần một hàng đợi mà người có độ ưu tiên cao hơn (như người già hoặc trẻ em) được phục vụ trước bất kể họ đến lúc nào, hãy tìm hiểu thêm về 'Hàng đợi ưu tiên' (Priority Queue) nhé, nó cực kỳ thú vị và hữu ích đấy!",
      steps: [
        { line: 7, explanation: "Khai báo hàng đợi chứa tên các khách hàng." },
        { line: 8, explanation: "Khách hàng A vào hàng đầu tiên." },
        { line: 10, explanation: "Khách hàng C vào hàng cuối cùng." },
        { line: 12, explanation: "Xem ai đang ở đầu hàng (Khách hàng A)." },
        { line: 14, explanation: "Xóa người đầu hàng, người thứ hai sẽ tiến lên vị trí đầu." }
      ]
    },
    quizzes: generateQuizzes("l5", "Queue"),
    practices: generatePractices("l5", "Queue")
  },
  {
    id: "l2",
    title: "Tìm kiếm nhị phân (Binary Search)",
    category: "SEARCH",
    content: {
      story: "Hãy tưởng tượng bạn đang tìm một từ vựng trong cuốn từ điển dày cộp 1000 trang. Thay vì lật từng trang một từ đầu đến cuối (mất rất nhiều thời gian và công sức), bạn quyết định mở ngay giữa cuốn sách ở trang 500. Nếu từ bạn tìm nằm sau trang 500, bạn có thể tự tin bỏ qua hoàn toàn 500 trang đầu tiên và chỉ tập trung tìm trong 500 trang còn lại. Bạn lại tiếp tục mở giữa phần còn lại đó (trang 750)... Cứ thế, chỉ sau vài lần lật, bạn đã tìm thấy từ đó một cách cực kỳ nhanh chóng! Đó chính là sức mạnh kỳ diệu của thuật toán 'Tìm kiếm nhị phân', giúp biến những công việc tìm kiếm khổng lồ trở nên đơn giản và hiệu quả hơn bao giờ hết.",
      concept: "Tìm kiếm nhị phân (Binary Search) là một thuật toán tìm kiếm đỉnh cao, hoạt động dựa trên nguyên lý 'chia để trị' trên một danh sách đã được sắp xếp theo thứ tự. Thay vì kiểm tra từng phần tử một cách tuần tự, thuật toán này liên tục chia đôi phạm vi tìm kiếm sau mỗi bước kiểm tra. Bằng cách so sánh giá trị cần tìm với phần tử nằm ở chính giữa, chúng ta có thể loại bỏ ngay lập tức một nửa số lượng phần tử không phù hợp. Điều này giúp tốc độ tìm kiếm tăng lên theo hàm logarit, nghĩa là ngay cả khi dữ liệu tăng lên gấp đôi, chúng ta cũng chỉ cần thêm đúng một bước kiểm tra duy nhất để tìm ra kết quả.",
      example: "Tìm số 7 trong dãy đã sắp xếp [1, 3, 5, 7, 9, 11, 13].\nBước 1: Điểm giữa là 7. Thấy ngay mục tiêu!\nChỉ mất đúng 1 bước thay vì phải mất 4 bước nếu tìm kiếm tuần tự từ đầu dãy.",
      idea: "Ý tưởng cốt lõi của Tìm kiếm nhị phân là tận dụng tối đa tính trật tự của dữ liệu để thu hẹp phạm vi tìm kiếm một cách nhanh nhất. Hãy coi nó như việc bạn đang thu hẹp vòng vây để bắt một mục tiêu: sau mỗi câu hỏi 'Mục tiêu nằm bên trái hay bên phải?', vòng vây của bạn sẽ nhỏ đi một nửa. Thuật toán này biến những bài toán tìm kiếm trong hàng tỷ dữ liệu thành những tác vụ chỉ mất khoảng 30 bước kiểm tra, giúp máy tính xử lý thông tin với tốc độ ánh sáng, mang lại hiệu suất vượt trội cho các ứng dụng tìm kiếm hiện đại ngày nay.",
      code: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> numbers = {10, 20, 30, 40, 50, 60, 70};\n    int target = 60;\n    int left = 0, right = numbers.size() - 1;\n    \n    while (left <= right) {\n        int mid = left + (right - left) / 2;\n        if (numbers[mid] == target) {\n            cout << \"Tìm thấy tại vị trí: \" << mid << endl;\n            return 0;\n        }\n        if (numbers[mid] < target) left = mid + 1;\n        else right = mid - 1;\n    }\n    cout << \"Không tìm thấy!\" << endl;\n    return 0;\n}",
      output: "Tìm thấy tại vị trí: 5",
      explanation: "Thuật toán sử dụng hai 'người gác cổng' là 'left' và 'right' để giới hạn phạm vi tìm kiếm hiện tại. Tại mỗi bước, chúng ta tính toán vị trí 'mid' nằm chính giữa hai người gác cổng này. Nếu giá trị tại 'mid' chính là mục tiêu, chúng ta kết thúc thành công. Nếu giá trị tại 'mid' nhỏ hơn mục tiêu, điều đó có nghĩa là mục tiêu chắc chắn nằm ở nửa bên phải, vì vậy chúng ta dời người gác cổng 'left' đến vị trí 'mid + 1'. Ngược lại, nếu giá trị tại 'mid' lớn hơn mục tiêu, chúng ta dời người gác cổng 'right' đến vị trí 'mid - 1'. Quá trình này lặp lại cho đến khi tìm thấy mục tiêu hoặc khi hai người gác cổng vượt qua nhau, báo hiệu rằng mục tiêu không tồn tại trong dãy.",
      simpleExplanation: "Tìm kiếm nhị phân giống như trò chơi đoán số thông minh: 'Tôi đang nghĩ một số từ 1 đến 100'. Nếu bạn đoán 50 và tôi nói 'Lớn hơn', bạn sẽ biết ngay số đó nằm từ 51 đến 100. Tiếp theo bạn đoán 75, tôi nói 'Nhỏ hơn', bạn thu hẹp lại từ 51 đến 74. Bằng cách luôn đoán ở chính giữa phạm vi còn lại, bạn sẽ tìm ra con số bí ẩn cực kỳ nhanh chóng, thường chỉ sau tối đa 7 lần đoán. Đó chính là cách máy tính 'suy nghĩ' khi thực hiện tìm kiếm nhị phân để tiết kiệm thời gian và năng lượng nhất có thể.",
      whenToUse: "BẮT BUỘC dùng khi bạn cần tìm kiếm trên một tập dữ liệu lớn đã được sắp xếp. Nếu dữ liệu chưa sắp xếp, bạn phải sắp xếp nó trước khi dùng thuật toán này.",
      commonMistakes: "1. Quên sắp xếp mảng trước khi tìm kiếm.\n2. Lỗi tràn số khi tính 'mid = (left + right) / 2' với left, right rất lớn. Hãy dùng 'left + (right - left) / 2'.",
      quickTips: "Độ phức tạp của nó là O(log N). Với 1 tỷ phần tử, bạn chỉ mất tối đa khoảng 30 lần đoán để tìm ra kết quả!",
      steps: [
        { line: 10, explanation: "Khởi tạo phạm vi tìm kiếm từ đầu đến cuối mảng." },
        { line: 13, explanation: "Vòng lặp chạy chừng nào phạm vi vẫn còn hợp lệ." },
        { line: 14, explanation: "Tính toán vị trí ở chính giữa phạm vi hiện tại." },
        { line: 16, explanation: "Nếu trúng mục tiêu, lưu lại vị trí và thoát." },
        { line: 20, explanation: "Nếu mục tiêu lớn hơn, thu hẹp phạm vi sang nửa bên phải." }
      ],
      examplePractice: {
        id: "l2_ex",
        title: "BOSS: Kẻ Gác Cổng Nhị Phân",
        difficulty: "Hard",
        isBoss: true,
        description: "Bạn đối mặt với Kẻ Gác Cổng. Hắn thách thức bạn tìm vị trí của X trong mảng đã sắp xếp. Nếu tìm sai, bạn sẽ bị nhốt mãi mãi! Hãy viết hàm binarySearch trả về vị trí của X, hoặc -1 nếu không thấy.",
        template: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint binarySearch(vector<int>& arr, int x) {\n    // Code của bạn\n}\n\nint main() {\n    int n, x; cin >> n >> x;\n    vector<int> a(n);\n    for(int i=0; i<n; i++) cin >> a[i];\n    cout << binarySearch(a, x);\n    return 0;\n}",
        testCases: [
          { input: "5 7\n1 3 5 7 9", expectedOutput: "3" },
          { input: "5 2\n1 3 5 7 9", expectedOutput: "-1" }
        ]
      }
    },
    quizzes: generateQuizzes("l2", "Binary Search"),
    practices: generatePractices("l2", "Binary Search")
  },
  {
    id: "l7",
    title: "Sắp xếp nổi bọt (Bubble Sort)",
    category: "SORT",
    content: {
      story: "Hãy tưởng tượng một hàng binh lính đang đứng lộn xộn với các chiều cao khác nhau. Đội trưởng nghiêm khắc đưa ra một mệnh lệnh đơn giản: 'Hai người đứng cạnh nhau, nếu người bên trái cao hơn người bên phải, hãy đổi chỗ cho nhau ngay lập tức!'. Sau một lượt đi từ đầu đến cuối hàng, người cao nhất chắc chắn sẽ bị đẩy dần về phía cuối và đứng ở vị trí cuối cùng của hàng. Quá trình này lặp lại liên tục cho đến khi cả hàng quân được sắp xếp ngay ngắn từ thấp đến cao. Những phần tử lớn nhất sẽ từ từ 'nổi lên' phía cuối dãy giống như những bọt khí nổi lên mặt nước, đó chính là lý do tại sao thuật toán này có cái tên thú vị là Sắp xếp nổi bọt.",
      concept: "Sắp xếp nổi bọt (Bubble Sort) là một trong những thuật toán sắp xếp cơ bản và dễ hiểu nhất trong lập trình. Nó hoạt động bằng cách liên tục duyệt qua mảng và so sánh từng cặp phần tử kề nhau. Nếu cặp phần tử đó đang đứng sai thứ tự (ví dụ phần tử đứng trước lớn hơn phần tử đứng sau trong sắp xếp tăng dần), thuật toán sẽ thực hiện hoán đổi vị trí của chúng. Sau mỗi lượt duyệt hoàn tất, phần tử lớn nhất còn lại trong đoạn chưa sắp xếp sẽ được đưa về đúng vị trí cuối cùng của nó. Thuật toán này giúp người mới bắt đầu dễ dàng hình dung về cách máy tính xử lý và sắp xếp dữ liệu theo một quy luật logic đơn giản.",
      example: "Dãy số ban đầu: [5, 1, 4, 2].\nLượt 1: So sánh (5,1) -> đổi thành [1,5,4,2]. So sánh (5,4) -> đổi thành [1,4,5,2]. So sánh (5,2) -> đổi thành [1,4,2,5].\nKết quả sau lượt 1: Số 5 đã 'nổi' về đúng vị trí cuối cùng!",
      idea: "Ý tưởng chủ đạo của Bubble Sort là đưa phần tử lớn nhất (hoặc nhỏ nhất) về đúng vị trí cuối cùng của dãy sau mỗi lượt duyệt. Hãy coi nó như một cuộc thi đẩy tạ, nơi những phần tử 'nặng ký' nhất sẽ dần dần bị đẩy về phía sau cùng của hàng. Qua mỗi vòng lặp, phạm vi cần xử lý sẽ thu hẹp lại vì các vị trí cuối cùng đã được 'chốt' bởi các phần tử lớn nhất. Đây là một cách tiếp cận trực quan, giúp chúng ta đảm bảo rằng sau tối đa N-1 lượt duyệt, toàn bộ mảng sẽ được sắp xếp hoàn hảo mà không bỏ sót bất kỳ phần tử nào.",
      code: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nvoid bubbleSort(vector<int>& a) {\n    int n = a.size();\n    for (int i = 0; i < n - 1; i++) {\n        for (int j = 0; j < n - i - 1; j++) {\n            if (a[j] > a[j+1]) {\n                swap(a[j], a[j+1]);\n            }\n        }\n    }\n}\n\nint main() {\n    vector<int> a = {5, 1, 4, 2, 8};\n    bubbleSort(a);\n    cout << \"Mảng sau khi sắp xếp nổi bọt: \";\n    for(int x : a) cout << x << \" \";\n    return 0;\n}",
      output: "Mảng sau khi sắp xếp nổi bọt: 1 2 4 5 8",
      explanation: "Trong thuật toán này, chúng ta sử dụng hai vòng lặp lồng nhau. Vòng lặp ngoài (biến i) đóng vai trò kiểm soát số lượt duyệt qua mảng, đảm bảo chúng ta thực hiện đủ số lần để mọi phần tử đều về đúng chỗ. Vòng lặp trong (biến j) thực hiện nhiệm vụ quan trọng nhất: so sánh các cặp phần tử cạnh nhau và hoán đổi nếu cần thiết. Lưu ý rằng sau mỗi lượt i, chúng ta trừ đi i trong vòng lặp j (n - i - 1) vì i phần tử cuối cùng đã được sắp xếp đúng rồi, không cần phải kiểm tra lại nữa. Điều này giúp chương trình chạy tối ưu hơn và tránh những phép so sánh thừa thãi không cần thiết.",
      simpleExplanation: "Bubble Sort giống như việc bạn đang sắp xếp các chai nước trên kệ theo chiều cao từ thấp đến cao. Bạn cứ nhìn hai chai cạnh nhau, nếu chai bên trái cao hơn chai bên phải, bạn đổi chỗ chúng cho nhau. Bạn làm như vậy từ đầu kệ đến cuối kệ, và chắc chắn chai cao nhất sẽ nằm ở tận cùng bên phải sau lượt đầu tiên. Bạn lại quay lại đầu kệ và làm tiếp như vậy cho những chai còn lại cho đến khi tất cả các chai đều đứng đúng vị trí của mình. Hình ảnh những chai cao 'nổi' dần sang bên phải giúp bạn ghi nhớ thuật toán này một cách cực kỳ sinh động và dễ dàng.",
      whenToUse: "Bạn nên sử dụng Bubble Sort khi mới bắt đầu học lập trình để rèn luyện tư duy về vòng lặp và logic hoán đổi dữ liệu. Thuật toán này cũng khá hữu ích khi bạn cần sắp xếp một mảng có kích thước rất nhỏ (vài phần tử) hoặc một mảng gần như đã được sắp xếp sẵn (khi đó bạn có thể tối ưu để dừng sớm). Tuy nhiên, vì tốc độ của nó khá chậm đối với các tập dữ liệu lớn, trong thực tế người ta thường ưu tiên các thuật toán mạnh mẽ hơn như QuickSort hay MergeSort. Dù vậy, hiểu rõ Bubble Sort là bước đệm không thể thiếu để bạn có thể chinh phục những thuật toán sắp xếp phức tạp và hiệu quả hơn trong tương lai.",
      commonMistakes: "1. Lặp thừa số lần: Quên không trừ đi 'i' trong vòng lặp trong, khiến máy tính phải làm việc vất vả hơn mức cần thiết.\n2. Nhầm lẫn điều kiện so sánh: Sử dụng dấu '<' thay vì '>' khiến mảng bị sắp xếp ngược (giảm dần thay vì tăng dần).\n3. Lỗi 'Index Out of Bounds': Truy cập vào a[j+1] khi j đang ở vị trí cuối cùng của mảng.\n4. Quên không thực hiện hoán đổi (swap) mà chỉ so sánh, khiến mảng giữ nguyên trạng thái ban đầu.\n5. Không tối ưu hóa: Chạy đủ N-1 lượt ngay cả khi mảng đã được sắp xếp xong từ sớm, làm lãng phí thời gian xử lý của hệ thống.",
      quickTips: "Độ phức tạp của Bubble Sort là O(N^2), nghĩa là nếu dữ liệu tăng gấp 10 lần, thời gian chạy sẽ tăng gấp 100 lần! Một mẹo nhỏ để tối ưu là hãy dùng một biến cờ hiệu (flag) để kiểm tra xem trong một lượt duyệt có xảy ra phép hoán đổi nào không. Nếu không có phép hoán đổi nào, nghĩa là mảng đã được sắp xếp xong và bạn có thể dừng vòng lặp ngay lập tức. Điều này giúp thuật toán chạy nhanh như chớp đối với những mảng đã gần như hoàn thiện, giúp chương trình của bạn thông minh và hiệu quả hơn rất nhiều.",
      steps: [
        { line: 7, explanation: "Vòng lặp ngoài kiểm soát số lượt duyệt." },
        { line: 8, explanation: "Vòng lặp trong so sánh các cặp phần tử cạnh nhau." },
        { line: 9, explanation: "Nếu phần tử trước lớn hơn phần tử sau, tiến hành đổi chỗ." }
      ],
      examplePractice: {
        id: "l7_ex",
        title: "Thực hành Bubble Sort",
        difficulty: "Easy",
        description: "Hoàn thiện hàm bubbleSort để sắp xếp mảng tăng dần.",
        template: "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nvoid bubbleSort(vector<int>& arr) {\n    // Code của bạn\n}\n\nint main() {\n    int n; cin >> n;\n    vector<int> a(n);\n    for(int i=0; i<n; i++) cin >> a[i];\n    bubbleSort(a);\n    for(int x : a) cout << x << \" \";\n    return 0;\n}",
        testCases: [
          { input: "5\n5 1 4 2 8", expectedOutput: "1 2 4 5 8" }
        ]
      }
    },
    quizzes: generateQuizzes("l7", "Bubble Sort"),
    practices: generatePractices("l7", "Bubble Sort")
  },
  {
    id: "l8",
    title: "Sắp xếp chọn (Selection Sort)",
    category: "SORT",
    content: {
      story: "Hãy tưởng tượng bạn có một bộ bài Tây đang bị xáo trộn lộn xộn trên mặt bàn. Bạn quét mắt qua toàn bộ bộ bài để tìm ra lá bài có giá trị nhỏ nhất, sau đó bạn đổi chỗ nó với lá bài đang nằm ở vị trí đầu tiên. Tiếp theo, bạn lại quét mắt qua phần còn lại của bộ bài (trừ lá đầu tiên đã xong) để tìm lá bài nhỏ thứ hai, và đổi chỗ nó với lá bài ở vị trí thứ hai... Cứ tiếp tục như vậy cho đến lá bài cuối cùng, toàn bộ bộ bài của bạn sẽ được sắp xếp ngăn nắp từ nhỏ đến lớn. Bạn luôn chủ động 'chọn' ra phần tử tốt nhất trong số những gì còn lại để đưa về đúng vị trí của nó, đó chính là tinh thần của thuật toán Sắp xếp chọn.",
      concept: "Sắp xếp chọn (Selection Sort) là một thuật toán sắp xếp trực quan, hoạt động bằng cách chia mảng thành hai phần riêng biệt: phần đã được sắp xếp nằm ở bên trái và phần chưa được sắp xếp nằm ở bên phải. Ở mỗi bước thực hiện, thuật toán sẽ tìm kiếm phần tử nhỏ nhất (hoặc lớn nhất) trong phần chưa được sắp xếp và thực hiện một phép hoán đổi duy nhất để đưa nó về vị trí đầu tiên của phần đó. Quá trình này giúp chúng ta dần dần xây dựng nên một dãy số hoàn chỉnh theo đúng thứ tự mong muốn. Đây là thuật toán cực kỳ ổn định về mặt số lượng phép hoán đổi, giúp giảm thiểu việc ghi dữ liệu vào bộ nhớ máy tính.",
      example: "Dãy số ban đầu: [5, 1, 4, 2].\nBước 1: Tìm thấy số 1 là nhỏ nhất, đổi chỗ nó với số 5 ở đầu dãy -> [1, 5, 4, 2].\nBước 2: Tìm thấy số 2 là nhỏ nhất trong phần còn lại [5, 4, 2], đổi chỗ nó với số 5 -> [1, 2, 4, 5].\nKết quả: Mảng đã được sắp xếp xong chỉ sau vài bước chọn lọc!",
      idea: "Ý tưởng cốt lõi của Selection Sort là mỗi lượt duyệt, chúng ta sẽ 'chốt' được một vị trí chính xác tuyệt đối bắt đầu từ đầu mảng. Thay vì hoán đổi liên tục như Bubble Sort, chúng ta chỉ ghi nhớ vị trí của phần tử tốt nhất và chỉ thực hiện hoán đổi một lần duy nhất khi đã duyệt hết phần còn lại. Điều này giúp thuật toán trở nên 'điềm tĩnh' và hiệu quả hơn trong những trường hợp mà việc di chuyển dữ liệu tốn nhiều chi phí hơn việc so sánh dữ liệu. Qua mỗi vòng lặp, danh sách các phần tử cần xem xét sẽ ngắn lại, giúp chúng ta tiến gần hơn đến kết quả cuối cùng một cách có hệ thống.",
      code: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nvoid selectionSort(vector<int>& a) {\n    int n = a.size();\n    for (int i = 0; i < n - 1; i++) {\n        int min_idx = i;\n        for (int j = i + 1; j < n; j++) {\n            if (a[j] < a[min_idx]) {\n                min_idx = j;\n            }\n        }\n        swap(a[i], a[min_idx]);\n    }\n}\n\nint main() {\n    vector<int> a = {64, 25, 12, 22, 11};\n    selectionSort(a);\n    cout << \"Mảng sau khi sắp xếp chọn: \";\n    for(int x : a) cout << x << \" \";\n    return 0;\n}",
      output: "Mảng sau khi sắp xếp chọn: 11 12 22 25 64",
      explanation: "Trong Selection Sort, vòng lặp ngoài (biến i) xác định vị trí hiện tại mà chúng ta đang muốn tìm phần tử nhỏ nhất để đặt vào. Vòng lặp trong (biến j) sẽ bắt đầu từ i+1 và chạy đến cuối mảng để tìm ra chỉ số của phần tử nhỏ nhất thực sự trong đoạn chưa sắp xếp. Biến 'min_idx' đóng vai trò như một mẩu giấy ghi chú để lưu lại vị trí tốt nhất mà chúng ta tìm thấy. Sau khi vòng lặp trong kết thúc, chúng ta mới thực hiện lệnh 'swap' để đưa phần tử tại 'min_idx' về vị trí 'i'. Cách làm này đảm bảo rằng mỗi vị trí trong mảng chỉ bị thay đổi giá trị tối đa một lần duy nhất trong suốt quá trình sắp xếp.",
      simpleExplanation: "Selection Sort giống như việc bạn đi siêu thị và muốn mua những món đồ rẻ nhất để tiết kiệm tiền. Bạn đi dọc kệ hàng, nhìn khắp lượt tất cả các món đồ và chọn ra món có giá rẻ nhất bỏ vào giỏ hàng đầu tiên. Sau đó, bạn lại tiếp tục nhìn những món đồ còn lại trên kệ, chọn món rẻ nhất tiếp theo và bỏ vào giỏ hàng thứ hai. Bạn cứ lặp lại quy trình 'nhìn - chọn - bỏ vào giỏ' như vậy cho đến khi mua đủ những thứ mình cần. Kết quả là trong giỏ hàng của bạn, các món đồ đã được sắp xếp một cách ngăn nắp theo giá tiền từ rẻ nhất đến đắt nhất mà không cần phải xáo trộn quá nhiều lần.",
      whenToUse: "Bạn nên sử dụng Selection Sort khi bộ nhớ máy tính bị hạn chế và bạn muốn giảm thiểu tối đa số lần ghi dữ liệu (vì nó thực hiện ít phép hoán đổi nhất so với các thuật toán có cùng độ phức tạp O(N^2)). Thuật toán này cũng rất hữu ích khi việc so sánh các phần tử diễn ra nhanh chóng nhưng việc di chuyển chúng lại tốn nhiều thời gian hoặc năng lượng. Ngoài ra, đây là một thuật toán tuyệt vời để giảng dạy về tư duy tìm kiếm tối ưu và quản lý chỉ số trong mảng, giúp học viên hiểu rõ hơn về cách thức hoạt động của các cấu trúc dữ liệu cơ bản trước khi tiến tới những thuật toán phức tạp hơn.",
      commonMistakes: "1. Quên không cập nhật biến 'min_idx' khi tìm thấy một phần tử nhỏ hơn trong vòng lặp trong.\n2. Thực hiện phép hoán đổi (swap) bên trong vòng lặp tìm kiếm thay vì đợi đến khi tìm xong, làm mất đi ưu thế về số lần hoán đổi của thuật toán.\n3. Nhầm lẫn giữa giá trị của phần tử (a[j]) và chỉ số của phần tử (j) khi cập nhật 'min_idx'.\n4. Lỗi 'Off-by-one' khiến vòng lặp bỏ sót phần tử cuối cùng hoặc truy cập ngoài phạm vi mảng.\n5. Sử dụng sai điều kiện so sánh khiến mảng bị sắp xếp theo thứ tự ngược lại với mong muốn ban đầu.",
      quickTips: "Hãy luôn nhớ: Selection Sort là thuật toán 'chọn người giỏi nhất'! Dù mảng của bạn đã được sắp xếp hoàn hảo hay đang cực kỳ lộn xộn, thuật toán này vẫn luôn kiên trì thực hiện đủ các bước so sánh với độ phức tạp O(N^2). Nó không có khả năng 'thông minh' để dừng sớm như Bubble Sort, nhưng bù lại nó cực kỳ ổn định và đáng tin cậy trong việc quản lý số lần thay đổi dữ liệu. Một mẹo nhỏ là hãy luôn in ra trạng thái của mảng sau mỗi bước hoán đổi để bạn có thể thấy rõ quá trình từng phần tử nhỏ nhất được đưa về đầu mảng như thế nào nhé!",
      steps: [
        { line: 7, explanation: "Duyệt qua từng vị trí trong mảng để đặt phần tử đúng vào đó." },
        { line: 8, explanation: "Giả sử phần tử hiện tại là nhỏ nhất." },
        { line: 9, explanation: "Tìm xem có phần tử nào nhỏ hơn nữa không trong phần còn lại." },
        { line: 13, explanation: "Đưa phần tử nhỏ nhất tìm được về vị trí hiện tại." }
      ],
      examplePractice: {
        id: "l8_ex",
        title: "Thực hành Selection Sort",
        difficulty: "Easy",
        description: "Cài đặt thuật toán Selection Sort để sắp xếp mảng tăng dần.",
        template: "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n    vector<int> a(n);\n    for(int i=0; i<n; i++) cin >> a[i];\n    // Code của bạn\n    for(int i=0; i<n; i++) cout << a[i] << \" \";\n    return 0;\n}",
        testCases: [
          { input: "5\n5 1 4 2 8", expectedOutput: "1 2 4 5 8" }
        ]
      }
    },
    quizzes: generateQuizzes("l8", "Selection Sort"),
    practices: generatePractices("l8", "Selection Sort")
  },
  {
    id: "l10",
    title: "Mảng cộng dồn (Prefix Sum)",
    category: "PREFIX SUM",
    content: {
      story: "Ngày xửa ngày xưa, có một vị vua muốn biết tổng số lương thực thu được từ ngày thứ L đến ngày thứ R trong kho của mình. Nếu mỗi lần vua hỏi, quân lính lại phải chạy vào kho và cộng dồn từng bao lúa của từng ngày một thì sẽ mất rất nhiều thời gian và làm vua nổi giận. Vì vậy, một người lính thông minh đã nghĩ ra cách tính sẵn: Ngày 1 thu được bao nhiêu, từ ngày 1 đến ngày 2 thu được tổng cộng bao nhiêu, từ ngày 1 đến ngày 3 thu được bao nhiêu... Cứ như vậy, họ có một danh sách tổng tích lũy. Khi vua hỏi về bất kỳ đoạn thời gian [L, R] nào, quân lính chỉ cần lấy (Tổng tích lũy đến ngày R) trừ đi (Tổng tích lũy đến ngày L-1). Kết quả hiện ra ngay lập tức trong sự ngỡ ngàng của nhà vua!",
      concept: "Mảng cộng dồn (Prefix Sum) là một kỹ thuật tiền xử lý dữ liệu cực kỳ mạnh mẽ và phổ biến trong lập trình thi đấu. Thay vì tính toán trực tiếp trên mảng gốc, chúng ta xây dựng một mảng mới gọi là mảng Prefix Sum, trong đó mỗi phần tử tại vị trí i sẽ lưu trữ tổng của tất cả các phần tử từ chỉ số đầu tiên đến chỉ số i của mảng ban đầu. Kỹ thuật này giúp chúng ta trả lời các câu hỏi về tổng của một đoạn con bất kỳ (Range Sum Query) một cách nhanh chóng mà không cần phải duyệt lại mảng nhiều lần. Đây là nền tảng quan trọng để giải quyết các bài toán phức tạp hơn liên quan đến mảng 2 chiều hoặc các bài toán tối ưu hóa truy vấn trên dãy số.",
      example: "Cho mảng gốc A = [3, 1, 4, 2].\nTa xây dựng mảng Prefix Sum P = [3, 4, 8, 10] (với P[0]=3, P[1]=3+1=4, P[2]=4+4=8, P[3]=8+2=10).\nNếu muốn tính tổng từ index 1 đến 2 (tức là 1 + 4), ta chỉ cần tính: P[2] - P[0] = 8 - 3 = 5.\nKết quả hoàn toàn chính xác và cực kỳ nhanh gọn!",
      idea: "Ý tưởng đột phá của Prefix Sum là chuyển bài toán tính tổng đoạn con (vốn mất thời gian O(N) cho mỗi lần tính) thành một bài toán tra cứu và thực hiện phép trừ đơn giản (chỉ mất thời gian O(1)). Bằng cách hy sinh một chút bộ nhớ để lưu trữ mảng cộng dồn, chúng ta có thể tiết kiệm được một lượng lớn thời gian xử lý khi phải thực hiện hàng ngàn, hàng vạn truy vấn tính tổng. Hãy coi mảng Prefix Sum như một cuốn sổ nhật ký ghi lại 'lịch sử tích lũy' của mảng, giúp bạn nhìn thấu mọi đoạn con chỉ trong nháy mắt mà không cần phải đếm lại từ đầu.",
      code: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> a = {3, 1, 4, 2, 5};\n    int n = a.size();\n    // Dùng n+1 để xử lý lề (p[0] = 0)\n    vector<long long> p(n + 1, 0);\n    \n    // Xây dựng mảng cộng dồn\n    for (int i = 0; i < n; i++) {\n        p[i+1] = p[i] + a[i];\n    }\n    \n    // Truy vấn tổng đoạn [1, 3] (phần tử thứ 2 đến thứ 4)\n    int L = 1, R = 3;\n    cout << \"Tổng đoạn [\" << L << \", \" << R << \"] là: \" << p[R+1] - p[L] << endl;\n    \n    return 0;\n}",
      output: "Tổng đoạn [1, 3] là: 7",
      explanation: "Trong đoạn mã trên, chúng ta khởi tạo mảng cộng dồn 'p' có kích thước n+1 thay vì n. Việc đặt p[0] = 0 đóng vai trò như một 'điểm tựa' an toàn, giúp công thức tính tổng đoạn [L, R] luôn là P[R+1] - P[L] mà không cần phải lo lắng về trường hợp L=0 (đầu mảng). Vòng lặp xây dựng mảng p chạy qua từng phần tử của mảng a, lấy giá trị tích lũy trước đó cộng thêm giá trị hiện tại để tạo ra giá trị tích lũy mới. Khi cần tính tổng đoạn, chúng ta chỉ việc truy xuất hai giá trị trong mảng p và thực hiện một phép trừ duy nhất, giúp chương trình đạt hiệu suất tối đa ngay cả với những mảng dữ liệu khổng lồ.",
      simpleExplanation: "Prefix Sum giống như việc bạn đang nuôi một con heo đất và mỗi ngày bạn đều ghi lại tổng số tiền đang có trong heo vào một cuốn sổ. Ngày thứ nhất bạn có 10k, ngày thứ hai bạn bỏ thêm 5k thì ghi vào sổ là 15k, ngày thứ ba bỏ thêm 20k thì ghi là 35k. Nếu bỗng nhiên bạn muốn biết trong 2 ngày gần nhất (ngày 2 và ngày 3) mình đã tiết kiệm được bao nhiêu, bạn không cần đập heo ra đếm lại. Bạn chỉ cần lấy tổng tiền của ngày thứ ba (35k) trừ đi tổng tiền của ngày thứ nhất (10k), kết quả 25k chính là số tiền bạn đã bỏ thêm vào trong hai ngày đó. Thật đơn giản và tiện lợi phải không nào?",
      whenToUse: "Kỹ thuật này là 'vũ khí hạng nặng' khi bạn đối mặt với các bài toán yêu cầu tính tổng của rất nhiều đoạn con khác nhau trên một mảng dữ liệu cố định (không thay đổi giá trị). Nó thường xuất hiện trong các bài toán về xử lý ảnh, phân tích dữ liệu tài chính, hoặc trong các cuộc thi lập trình khi giới hạn thời gian cực kỳ khắt khe. Ngoài ra, Prefix Sum còn là tiền đề để giải quyết các bài toán nâng cao hơn như mảng cộng dồn 2 chiều (để tính tổng các hình chữ nhật con trong một ma trận) hoặc kết hợp với kỹ thuật mảng hiệu (Difference Array) để cập nhật đoạn con một cách hiệu quả.",
      commonMistakes: "1. Lỗi 'Off-by-one': Đây là lỗi phổ biến nhất khi bạn xác định sai chỉ số L và R trong mảng cộng dồn, dẫn đến kết quả bị thừa hoặc thiếu một phần tử.\n2. Quên khởi tạo p[0] = 0: Điều này khiến việc tính tổng các đoạn bắt đầu từ đầu mảng bị sai lệch hoặc gây ra lỗi truy cập bộ nhớ.\n3. Tràn số (Overflow): Tổng của nhiều số nguyên lớn có thể vượt quá giới hạn của kiểu 'int', vì vậy hãy luôn ưu tiên sử dụng kiểu 'long long' cho mảng Prefix Sum.\n4. Sử dụng Prefix Sum cho mảng hay thay đổi: Nếu mảng gốc bị cập nhật giá trị liên tục, việc xây dựng lại mảng Prefix Sum sẽ rất tốn kém, lúc đó bạn nên dùng Segment Tree hoặc Fenwick Tree.",
      quickTips: "Một mẹo nhỏ để ghi nhớ công thức: Tổng đoạn từ phần tử thứ i đến thứ j (theo chỉ số 1) luôn là P[j] - P[i-1]. Nếu bạn dùng mảng Prefix Sum bắt đầu từ chỉ số 1, việc lập trình sẽ trở nên cực kỳ trong sáng và ít sai sót hơn. Hãy luôn kiểm tra kỹ giới hạn của dữ liệu để chọn kiểu dữ liệu phù hợp cho mảng cộng dồn, tránh những lỗi tràn số đáng tiếc làm hỏng cả bài toán của bạn nhé!",
      steps: [
        { line: 8, explanation: "Khởi tạo mảng p với n+1 phần tử để xử lý lề dễ dàng." },
        { line: 11, explanation: "Tính tổng tích lũy: phần tử hiện tại bằng tổng trước đó cộng giá trị mới." },
        { line: 16, explanation: "Công thức thần thánh: Tổng [L, R] = P[R+1] - P[L]." }
      ],
      examplePractice: {
        id: "l10_ex",
        title: "Thực hành Prefix Sum",
        difficulty: "Easy",
        description: "Cho mảng A, tính mảng Prefix Sum P.",
        template: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n    vector<int> a(n);\n    for(int i=0; i<n; i++) cin >> a[i];\n    // Code của bạn\n    return 0;\n}",
        testCases: [
          { input: "4\n1 2 3 4", expectedOutput: "1 3 6 10" }
        ]
      }
    },
    quizzes: generateQuizzes("l10", "Prefix Sum"),
    practices: generatePractices("l10", "Prefix Sum")
  },
  {
    id: "l11",
    title: "Đếm tần suất (Frequency Counting)",
    category: "FREQUENCY",
    content: {
      story: "Trong một thư viện khổng lồ với hàng ngàn cuốn sách, người thủ thư muốn biết chính xác mỗi cuốn sách xuất hiện bao nhiêu lần trên kệ. Thay vì phải cầm bút ghi tên từng cuốn một cách chậm chạp, người thủ thư thông minh đã chuẩn bị một dãy các ngăn kéo được đánh số thứ tự từ 1 đến 100. Mỗi khi nhìn thấy một cuốn sách có mã số là X, người thủ thư chỉ việc đi tới ngăn kéo số X và bỏ vào đó một mẩu giấy nhỏ. Đến cuối ngày, thay vì phải lục tìm trong danh sách dài dằng dặc, người thủ thư chỉ cần mở từng ngăn kéo và đếm số mẩu giấy bên trong là biết ngay cuốn sách đó xuất hiện bao nhiêu lần. Cách làm này cực kỳ nhanh chóng và không bao giờ bị nhầm lẫn!",
      concept: "Đếm tần suất (Frequency Counting) là một kỹ thuật sử dụng một mảng phụ (thường được gọi là mảng đánh dấu hoặc mảng đếm) để lưu trữ số lần xuất hiện của các giá trị trong mảng gốc. Thay vì phải sử dụng các vòng lặp lồng nhau để đếm từng phần tử (mất thời gian O(N^2)), kỹ thuật này cho phép chúng ta thống kê toàn bộ mảng chỉ trong một lượt duyệt duy nhất (thời gian O(N)). Đây là một trong những ứng dụng kinh điển của việc đánh đổi không gian bộ nhớ để lấy tốc độ xử lý, giúp chương trình của bạn hoạt động cực kỳ hiệu quả khi xử lý các tập dữ liệu có các giá trị nằm trong một phạm vi giới hạn nhất định.",
      example: "Giả sử bạn có mảng A = [1, 2, 1, 3, 2].\nTa chuẩn bị mảng đếm C ban đầu toàn số 0.\nDuyệt qua A: Gặp số 1 -> C[1]=1. Gặp số 2 -> C[2]=1. Gặp số 1 lần nữa -> C[1]=2. Gặp số 3 -> C[3]=1. Gặp số 2 lần nữa -> C[2]=2.\nKết quả cuối cùng: C[1]=2, C[2]=2, C[3]=1. Vậy số 1 và số 2 xuất hiện 2 lần, số 3 xuất hiện 1 lần.",
      idea: "Ý tưởng then chốt của kỹ thuật này là sử dụng chính giá trị của phần tử trong mảng gốc làm chỉ số (index) cho mảng đếm. Điều này biến việc tìm kiếm và cập nhật số lần xuất hiện trở thành một phép truy cập mảng trực tiếp, chỉ mất thời gian O(1). Hãy tưởng tượng mỗi giá trị là một 'địa chỉ' duy nhất, và mảng đếm là một dãy các ngôi nhà tại các địa chỉ đó. Mỗi khi một giá trị xuất hiện, chúng ta chỉ việc gõ cửa ngôi nhà tương ứng và tăng số người bên trong lên một. Đây là cách tiếp cận cực kỳ thông minh để quản lý dữ liệu một cách có hệ thống.",
      code: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> a = {1, 2, 1, 3, 2, 1, 5, 5};\n    // Giả sử các số trong mảng nằm trong khoảng [0, 100]\n    int count[101] = {0};\n    \n    for (int x : a) {\n        count[x]++; // Tăng số lần xuất hiện của giá trị x\n    }\n    \n    cout << \"Thống kê tần suất xuất hiện:\" << endl;\n    for (int i = 0; i <= 100; i++) {\n        if (count[i] > 0) {\n            cout << \"- Số \" << i << \" xuất hiện \" << count[i] << \" lần.\" << endl;\n        }\n    }\n    \n    return 0;\n}",
      output: "Thống kê tần suất xuất hiện:\n- Số 1 xuất hiện 3 lần.\n- Số 2 xuất hiện 2 lần.\n- Số 3 xuất hiện 1 lần.\n- Số 5 xuất hiện 2 lần.",
      explanation: "Trong chương trình này, mảng 'count' được khởi tạo với tất cả các phần tử bằng 0 bằng cú pháp {0}. Khi chúng ta duyệt qua mảng gốc 'a', mỗi giá trị 'x' sẽ được dùng làm chỉ số để thực hiện lệnh 'count[x]++'. Lệnh này có nghĩa là: 'Hãy đi đến ngăn kéo số x và cộng thêm 1 vào giá trị hiện có ở đó'. Sau khi kết thúc vòng lặp, mảng 'count' sẽ chứa toàn bộ thông tin về tần suất của các số. Cuối cùng, chúng ta chỉ cần duyệt qua mảng 'count', nếu thấy vị trí nào có giá trị lớn hơn 0 thì đó chính là số đã xuất hiện trong mảng gốc, và giá trị tại đó chính là số lần nó xuất hiện.",
      simpleExplanation: "Kỹ thuật đếm tần suất giống hệt như việc bạn đang tổ chức một cuộc bầu cử lớp trưởng. Mỗi ứng cử viên sẽ có một chiếc hòm phiếu riêng mang tên của mình. Mỗi khi một bạn học sinh bỏ một lá phiếu bầu cho ứng cử viên nào, bạn chỉ việc bỏ lá phiếu đó vào đúng chiếc hòm mang tên người đó. Sau khi tất cả các bạn đã bỏ phiếu xong, bạn chỉ cần đếm số lượng lá phiếu trong từng chiếc hòm là sẽ biết ngay mỗi ứng cử viên được bao nhiêu phiếu bầu. Bạn không cần phải đọc lại từng lá phiếu từ đầu đến cuối nhiều lần, giúp việc kiểm phiếu trở nên cực kỳ nhanh chóng và minh bạch.",
      whenToUse: "Bạn nên sử dụng kỹ thuật này khi cần đếm số lần xuất hiện của các phần tử, tìm phần tử xuất hiện nhiều nhất (Mode), hoặc kiểm tra xem một giá trị có tồn tại trong mảng hay không mà không muốn mất thời gian tìm kiếm. Điều kiện lý tưởng để áp dụng là khi các giá trị trong mảng gốc là các số nguyên không âm và nằm trong một phạm vi nhỏ (ví dụ từ 0 đến 10^6). Ngoài ra, nó cũng là bước chuẩn bị quan trọng cho các thuật toán sắp xếp tốc độ cao như Counting Sort hoặc dùng để giải quyết các bài toán về chuỗi ký tự (đếm số lần xuất hiện của các chữ cái từ 'a' đến 'z').",
      commonMistakes: "1. Sử dụng mảng đếm quá nhỏ: Nếu mảng gốc có giá trị 1000 nhưng mảng đếm chỉ có kích thước 100, chương trình sẽ bị lỗi truy cập bộ nhớ nghiêm trọng.\n2. Quên khởi tạo mảng đếm bằng 0: Các giá trị rác trong bộ nhớ sẽ làm kết quả đếm của bạn bị sai lệch hoàn toàn.\n3. Giá trị âm hoặc quá lớn: Mảng thông thường không thể dùng số âm làm chỉ số, và cũng không thể khai báo mảng quá lớn (ví dụ 10^9). Trong trường hợp này, bạn phải dùng 'std::map' hoặc 'std::unordered_map'.\n4. Nhầm lẫn giữa giá trị phần tử và tần suất: Luôn nhớ rằng chỉ số là 'giá trị', còn giá trị tại chỉ số đó là 'tần suất'.",
      quickTips: "Để an toàn, hãy luôn khai báo mảng đếm có kích thước lớn hơn giá trị lớn nhất có thể của mảng gốc một vài đơn vị (ví dụ `int count[MAX_VAL + 5]`). Nếu bạn cần đếm các ký tự trong chuỗi, hãy nhớ rằng các ký tự thực chất là các số nguyên (mã ASCII), vì vậy bạn có thể dùng `count[s[i]]++` một cách bình thường. Một mẹo nhỏ khác là hãy dùng `std::unordered_map` nếu bạn không biết trước phạm vi của các giá trị, nó sẽ giúp bạn đếm tần suất một cách linh hoạt mà vẫn giữ được tốc độ xử lý rất nhanh!",
      steps: [
        { line: 8, explanation: "Khởi tạo mảng đếm với kích thước đủ lớn và tất cả bằng 0." },
        { line: 11, explanation: "Dùng giá trị x làm chỉ số để tăng biến đếm tương ứng." },
        { line: 15, explanation: "Chỉ in ra những giá trị thực sự có xuất hiện (count > 0)." }
      ],
      examplePractice: {
        id: "l11_ex",
        title: "Thực hành Đếm tần suất",
        difficulty: "Easy",
        description: "Cho mảng A gồm n số nguyên (1 <= A[i] <= 100). Đếm số lần xuất hiện của số X.",
        template: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n, x; cin >> n >> x;\n    vector<int> a(n);\n    for(int i=0; i<n; i++) cin >> a[i];\n    // Code của bạn\n    return 0;\n}",
        testCases: [
          { input: "5 1\n1 2 1 3 2", expectedOutput: "2" }
        ]
      }
    },
    quizzes: generateQuizzes("l11", "Frequency Counting"),
    practices: generatePractices("l11", "Frequency Counting")
  },
  {
    id: "l12",
    title: "Duyệt theo chiều sâu (DFS)",
    category: "GRAPH",
    content: {
      story: "Hãy tưởng tượng bạn đang lạc vào một mê cung tối tăm và rộng lớn. Để tìm lối thoát, bạn quyết định sử dụng một chiến thuật mạo hiểm: 'Mình sẽ cứ đi thẳng về phía trước, rẽ vào ngách đầu tiên mình thấy và đi sâu mãi cho đến khi gặp ngõ cụt. Chỉ khi không còn đường nào để đi tiếp, mình mới quay lại ngã rẽ gần nhất để thử một con đường khác'. Chiến thuật này giúp bạn khám phá hết một nhánh của mê cung trước khi chuyển sang nhánh khác, đảm bảo không bỏ sót bất kỳ ngóc ngách nào. Đây chính là cách mà thuật toán Tìm kiếm theo chiều sâu (DFS) vận hành để chinh phục những đồ thị phức tạp nhất.",
      concept: "Duyệt theo chiều sâu (Depth First Search - DFS) là một thuật toán nền tảng để duyệt hoặc tìm kiếm trên các cấu trúc dữ liệu dạng cây hoặc đồ thị. Đặc điểm cốt lõi của DFS là nó ưu tiên khám phá sâu nhất có thể dọc theo mỗi nhánh trước khi thực hiện thao tác quay lui (backtrack). Thuật toán này bắt đầu từ một đỉnh nguồn và đi theo một con đường cho đến khi không thể đi tiếp được nữa, sau đó nó quay lại đỉnh gần nhất vẫn còn những hàng xóm chưa được thăm. DFS cực kỳ hữu ích trong việc xác định cấu trúc của đồ thị, tìm kiếm các thành phần liên thông, hoặc giải quyết các bài toán yêu cầu duyệt qua tất cả các khả năng có thể xảy ra.",
      example: "Hãy nghĩ về việc duyệt một cây gia phả: Bạn bắt đầu tìm hiểu về cụ nội, sau đó đến ông nội, rồi đến bố, rồi đến chính bạn, và cuối cùng là con của bạn. Bạn đi hết toàn bộ dòng dõi trực hệ của mình trước khi quay lại để tìm hiểu về các anh em của ông nội hoặc các bác của mình. Cách tiếp cận 'đi hết một dòng rồi mới sang dòng khác' này chính là minh họa sống động nhất cho thuật toán DFS trong đời sống thực tế.",
      idea: "Ý tưởng chủ đạo của DFS là sử dụng cơ chế Đệ quy (Recursion) hoặc một cấu trúc dữ liệu Ngăn xếp (Stack) để ghi nhớ lộ trình đã đi. Việc này cho phép thuật toán 'nhớ' được mình đã đến từ đâu để có thể quay lại chính xác ngã rẽ trước đó khi gặp ngõ cụt. Bằng cách kết hợp với một mảng đánh dấu các đỉnh đã thăm, DFS đảm bảo rằng nó sẽ không bao giờ bị rơi vào vòng lặp vô tận và sẽ hoàn thành việc khám phá toàn bộ đồ thị một cách có hệ thống và triệt để nhất.",
      code: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nvector<int> adj[100];\nbool visited[100];\n\nvoid dfs(int u) {\n    visited[u] = true;\n    cout << \"Đang thăm đỉnh: \" << u << endl;\n    for (int v : adj[u]) {\n        if (!visited[v]) {\n            dfs(v);\n        }\n    }\n}\n\nint main() {\n    // Tạo đồ thị mẫu\n    adj[1] = {2, 3};\n    adj[2] = {4, 5};\n    adj[3] = {6};\n    \n    cout << \"Bắt đầu hành trình DFS từ đỉnh 1:\" << endl;\n    dfs(1);\n    return 0;\n}",
      output: "Bắt đầu hành trình DFS từ đỉnh 1:\nĐang thăm đỉnh: 1\nĐang thăm đỉnh: 2\nĐang thăm đỉnh: 4\nĐang thăm đỉnh: 5\nĐang thăm đỉnh: 3\nĐang thăm đỉnh: 6",
      explanation: "Trong đoạn mã DFS đệ quy này, hàm 'dfs(u)' thực hiện hai nhiệm vụ quan trọng ngay khi bắt đầu: đánh dấu đỉnh 'u' là đã thăm (visited[u] = true) và xử lý dữ liệu tại đỉnh đó. Sau đó, nó sử dụng một vòng lặp để duyệt qua danh sách các đỉnh kề 'v' của 'u'. Với mỗi đỉnh 'v' chưa được thăm, thuật toán lại tự gọi chính nó (dfs(v)), tạo ra một hiệu ứng 'đi sâu' liên tục. Khi một lời gọi hàm kết thúc (gặp ngõ cụt), chương trình sẽ tự động quay lại dòng lệnh tiếp theo của hàm gọi nó, thực hiện quá trình quay lui một cách tự nhiên nhờ vào cơ chế quản lý ngăn xếp của ngôn ngữ lập trình.",
      simpleExplanation: "DFS giống như việc bạn đang khám phá một hang động kỳ bí có nhiều ngách nhỏ. Bạn chọn một ngách và cứ đi sâu mãi vào trong, đi cho đến khi nào chạm vách đá không đi được nữa thì thôi. Lúc đó, bạn mới lùi lại từng bước một cho đến khi thấy một ngách khác mà mình chưa vào, rồi bạn lại tiếp tục đi sâu vào ngách đó. Cứ như vậy, bạn sẽ khám phá được toàn bộ hang động mà không bao giờ bị lạc đường hay đi lặp lại những chỗ đã qua, vì bạn luôn đánh dấu những nơi mình đã đặt chân tới.",
      whenToUse: "Thuật toán DFS là lựa chọn hàng đầu khi bạn cần kiểm tra xem hai đỉnh trong đồ thị có đường đi tới nhau hay không, hoặc khi cần đếm số lượng các thành phần liên thông. Nó cũng cực kỳ mạnh mẽ trong việc tìm kiếm các chu trình, thực hiện sắp xếp topo, hoặc giải các bài toán đố yêu cầu thử sai như Sudoku và tìm đường trong mê cung. Ngoài ra, DFS còn được dùng để tìm các thành phần liên thông mạnh trong đồ thị có hướng, một bài toán quan trọng trong phân tích mạng lưới xã hội và tối ưu hóa hệ thống.",
      commonMistakes: "1. Quên đánh dấu đỉnh đã thăm: Đây là sai lầm chết người khiến hàm đệ quy gọi nhau mãi mãi, dẫn đến lỗi 'Stack Overflow' làm sập chương trình.\n2. Không xử lý đồ thị không liên thông: Nếu đồ thị có nhiều phần rời nhau, một lần gọi DFS sẽ không thể thăm hết tất cả các đỉnh. Bạn cần một vòng lặp bên ngoài để kiểm tra mọi đỉnh.\n3. Nhầm lẫn giữa DFS và BFS: Sử dụng hàng đợi (Queue) thay vì ngăn xếp (Stack) sẽ biến thuật toán của bạn thành BFS, làm thay đổi hoàn toàn thứ tự khám phá đỉnh.\n4. Đệ quy quá sâu: Với những đồ thị có hàng triệu đỉnh, đệ quy có thể làm tràn bộ nhớ stack. Trong trường hợp đó, bạn nên sử dụng DFS phiên bản vòng lặp kết hợp với Stack thủ công.",
      quickTips: "Hãy luôn nhớ quy tắc vàng của DFS: 'Đi sâu hết mức, quay lại khi cần'. Để làm chủ thuật toán này, bạn hãy tập vẽ sơ đồ cây đệ quy ra giấy để thấy rõ cách các hàm gọi nhau và quay lui. Một mẹo nhỏ là bạn có thể thêm các biến thời gian (discovery time và finish time) vào DFS để giải quyết được rất nhiều bài toán nâng cao về đồ thị đấy!",
      steps: [
        { line: 8, explanation: "Bắt đầu hàm DFS tại đỉnh u." },
        { line: 9, explanation: "Đánh dấu đỉnh u đã được thăm để không quay lại nữa." },
        { line: 11, explanation: "Duyệt qua danh sách các đỉnh hàng xóm của u." },
        { line: 12, explanation: "Nếu hàng xóm v chưa được thăm, hãy đi sâu vào v." }
      ]
    },
    quizzes: generateQuizzes("l12", "DFS"),
    practices: generatePractices("l12", "DFS")
  },
  {
    id: "l13",
    title: "Duyệt theo chiều rộng (BFS)",
    category: "GRAPH",
    content: {
      story: "Hãy tưởng tượng bạn đang đứng bên bờ một hồ nước phẳng lặng và ném một hòn đá nhỏ xuống tâm hồ. Ngay lập tức, những vòng sóng tròn bắt đầu xuất hiện và lan tỏa đều ra xung quanh theo mọi hướng. Những điểm nằm gần tâm nhất sẽ nhận được sóng đầu tiên, sau đó mới đến các điểm ở xa hơn theo từng lớp sóng đồng tâm. Đây chính là cách mà thuật toán Tìm kiếm theo chiều rộng (BFS) khám phá thế giới đồ thị: nó không đi sâu vào một ngách mà lan tỏa ra xung quanh, thăm tất cả những người hàng xóm gần nhất trước khi tiến xa hơn tới những người bạn của hàng xóm đó.",
      concept: "Duyệt theo chiều rộng (Breadth First Search - BFS) là một thuật toán duyệt đồ thị theo chiến lược 'loang' dần theo từng lớp. Bắt đầu từ một đỉnh nguồn, thuật toán sẽ thăm tất cả các đỉnh có khoảng cách là 1 (hàng xóm trực tiếp), sau đó mới chuyển sang thăm các đỉnh có khoảng cách là 2, rồi đến khoảng cách là 3, và cứ thế tiếp tục cho đến khi không còn đỉnh nào để khám phá. BFS đảm bảo rằng khi nó tìm thấy một đỉnh, con đường mà nó vừa đi qua chính là con đường ngắn nhất (tính theo số cạnh) từ đỉnh nguồn tới đỉnh đó. Đây là đặc tính cực kỳ quan trọng khiến BFS trở thành công cụ không thể thay thế trong việc tìm kiếm đường đi tối ưu.",
      example: "Hãy nghĩ về cách một tin đồn lan truyền trong một ngôi trường: Đầu tiên, bạn kể cho 3 người bạn thân nhất của mình (lớp 1). Sau đó, mỗi người bạn đó lại kể cho những người bạn khác của họ (lớp 2). Tin đồn sẽ lan tỏa rộng dần ra toàn trường theo từng 'vòng tròn quan hệ'. Những người ở gần bạn nhất sẽ biết tin sớm nhất, còn những người ở xa hơn sẽ biết muộn hơn. Cách lan truyền theo từng lớp người này chính là mô hình hoạt động chính xác của thuật toán BFS.",
      idea: "Ý tưởng then chốt của BFS là sử dụng một cấu trúc dữ liệu Hàng đợi (Queue) để quản lý thứ tự thăm các đỉnh. Đỉnh nào được phát hiện trước sẽ được đưa vào hàng đợi trước và do đó sẽ được lấy ra để thăm trước (theo nguyên tắc FIFO - First In, First Out). Bằng cách này, thuật toán luôn ưu tiên xử lý hết các đỉnh ở cùng một mức độ 'gần' trước khi tiến xa hơn. Kết hợp với một mảng đánh dấu các đỉnh đã thăm, BFS giúp chúng ta khám phá đồ thị một cách công bằng và có hệ thống, không bao giờ bị sa lầy vào một nhánh quá sâu.",
      code: "#include <iostream>\n#include <vector>\n#include <queue>\nusing namespace std;\n\nvoid bfs(int startNode, vector<int> adj[], int n) {\n    vector<bool> visited(n + 1, false);\n    queue<int> q;\n    \n    visited[startNode] = true;\n    q.push(startNode);\n    \n    cout << \"Thứ tự thăm các đỉnh: \";\n    while (!q.empty()) {\n        int u = q.front();\n        q.pop();\n        cout << u << \" \";\n        \n        for (int v : adj[u]) {\n            if (!visited[v]) {\n                visited[v] = true;\n                q.push(v);\n            }\n        }\n    }\n    cout << endl;\n}\n\nint main() {\n    vector<int> adj[10];\n    adj[1] = {2, 3};\n    adj[2] = {4};\n    adj[3] = {5};\n    \n    bfs(1, adj, 5);\n    return 0;\n}",
      output: "Thứ tự thăm các đỉnh: 1 2 3 4 5",
      explanation: "Trong thuật toán BFS, chúng ta bắt đầu bằng cách cho đỉnh nguồn vào hàng đợi và đánh dấu nó đã thăm. Trong vòng lặp 'while', chúng ta liên tục lấy đỉnh 'u' ở đầu hàng đợi ra để xử lý. Với mỗi đỉnh 'u', chúng ta duyệt qua tất cả các hàng xóm 'v' của nó. Nếu 'v' chưa được thăm, chúng ta lập tức đánh dấu nó đã thăm và cho vào cuối hàng đợi để chờ đến lượt xử lý sau. Việc đánh dấu 'visited' ngay khi cho vào hàng đợi là cực kỳ quan trọng để tránh việc một đỉnh bị đẩy vào hàng đợi nhiều lần, giúp thuật toán chạy hiệu quả với thời gian O(V+E), trong đó V là số đỉnh và E là số cạnh.",
      simpleExplanation: "BFS giống như việc bạn đang đi tìm một người bạn trong một tòa nhà chung cư nhiều tầng. Thay vì chạy thẳng lên tầng cao nhất, bạn quyết định kiểm tra kỹ lưỡng từng tầng một. Đầu tiên bạn kiểm tra tất cả các phòng ở tầng 1. Nếu không thấy, bạn mới di chuyển lên tầng 2 và kiểm tra mọi phòng ở đó, rồi mới lên tầng 3. Cách tìm kiếm 'quét sạch từng tầng' này giúp bạn chắc chắn rằng mình sẽ tìm thấy người bạn đó ở vị trí gần mặt đất nhất có thể, và không bao giờ bỏ sót bất kỳ căn phòng nào ở các tầng thấp hơn.",
      whenToUse: "BFS là 'ông vua' trong việc tìm đường đi ngắn nhất trên đồ thị không có trọng số (hoặc các cạnh có độ dài bằng nhau). Nó cũng được dùng để tìm các thành phần liên thông, kiểm tra đồ thị hai phía, hoặc trong các bài toán về trò chơi (như tìm số bước ít nhất để giải một khối Rubik). Trong lĩnh vực mạng máy tính, BFS được dùng để tìm kiếm các nút lân cận trong mạng ngang hàng (P2P) hoặc trong các thuật toán tìm kiếm đường truyền dữ liệu tối ưu. Nếu bạn thấy từ khóa 'ngắn nhất' hoặc 'ít bước nhất', hãy nghĩ ngay đến BFS!",
      commonMistakes: "1. Quên đánh dấu 'visited' khi cho đỉnh vào hàng đợi: Đây là lỗi kinh điển khiến hàng đợi bị phình to vô hạn và làm chương trình chạy cực chậm hoặc hết bộ nhớ.\n2. Sử dụng sai cấu trúc dữ liệu: Dùng Stack thay vì Queue sẽ khiến thuật toán hoạt động giống DFS hơn là BFS.\n3. Không xử lý đồ thị không liên thông: Tương tự DFS, bạn cần một vòng lặp ngoài nếu muốn thăm tất cả các đỉnh trong một đồ thị bị chia cắt.\n4. Nhầm lẫn về đường đi ngắn nhất: BFS chỉ tìm được đường đi ngắn nhất khi các cạnh không có trọng số. Nếu các cạnh có độ dài khác nhau, bạn phải dùng thuật toán Dijkstra.",
      quickTips: "Một mẹo nhỏ để quản lý khoảng cách: Bạn có thể dùng một mảng `dist[]` để lưu khoảng cách từ đỉnh nguồn đến mọi đỉnh khác. Khi thăm đỉnh 'v' từ đỉnh 'u', hãy đặt `dist[v] = dist[u] + 1`. Điều này giúp bạn không chỉ biết thứ tự thăm mà còn biết chính xác mỗi đỉnh cách nguồn bao xa. Hãy luôn nhớ: BFS là 'loang', là 'sóng nước', là sự công bằng trong việc khám phá mọi hướng cùng một lúc!",
      steps: [
        { line: 11, explanation: "Đánh dấu đỉnh bắt đầu đã thăm và cho vào hàng đợi." },
        { line: 13, explanation: "Lặp cho đến khi không còn đỉnh nào để thăm." },
        { line: 14, explanation: "Lấy đỉnh ở đầu hàng đợi ra để xử lý." },
        { line: 18, explanation: "Duyệt qua các đỉnh hàng xóm của đỉnh hiện tại." },
        { line: 20, explanation: "Nếu hàng xóm chưa thăm, đánh dấu đã thăm và cho vào cuối hàng đợi." }
      ],
      examplePractice: {
        id: "l13_ex",
        title: "BOSS: Chúa Tể Những Làn Sóng",
        difficulty: "Hard",
        isBoss: true,
        description: "Chúa Tể Những Làn Sóng đang tấn công! Hãy dùng BFS để tìm khoảng cách ngắn nhất từ đỉnh 1 đến đỉnh N. Đồ thị có N đỉnh và M cạnh không trọng số.",
        template: "#include <iostream>\n#include <vector>\n#include <queue>\nusing namespace std;\n\nint main() {\n    int n, m; cin >> n >> m;\n    vector<int> adj[n+1];\n    for(int i=0; i<m; i++) {\n        int u, v; cin >> u >> v;\n        adj[u].push_back(v);\n        adj[v].push_back(u);\n    }\n    // Code của bạn để tìm khoảng cách từ 1 đến n\n    return 0;\n}",
        testCases: [
          { input: "3 2\n1 2\n2 3", expectedOutput: "2" }
        ]
      }
    },
    quizzes: generateQuizzes("l13", "BFS"),
    practices: generatePractices("l13", "BFS")
  },
  {
    id: "l14",
    title: "Map & Set (Cấu trúc dữ liệu ánh xạ)",
    category: "STL",
    content: {
      story: "Hãy tưởng tượng bạn là một vị quản gia đại tài đang quản lý một lâu đài cổ kính với hàng ngàn báu vật. Để giữ cho mọi thứ ngăn nắp, bạn sử dụng hai công cụ thần kỳ:\n\n1. **Chiếc Túi Lọc (std::set):** Chiếc túi này có một phép thuật đặc biệt là nó chỉ chấp nhận những vật phẩm duy nhất. Nếu bạn bỏ vào một viên kim cương, rồi lại cố tình bỏ thêm một viên kim cương y hệt, chiếc túi sẽ tự động nhận diện và chỉ giữ lại đúng một viên duy nhất. Ngoài ra, chiếc túi này còn tự động sắp xếp các báu vật theo thứ tự từ nhỏ đến lớn để bạn dễ dàng tìm kiếm.\n\n2. **Cuốn Sổ Danh Bạ (std::map):** Đây là nơi bạn ghi chép thông tin theo cặp 'Tên vật phẩm' và 'Vị trí cất giữ'. Ví dụ: 'Chìa khóa vàng' -> 'Ngăn kéo 1'. Mỗi khi cần tìm chìa khóa vàng, bạn chỉ cần tra cứu tên (Key) và ngay lập tức biết được vị trí (Value) của nó. Trong cuốn sổ này, mỗi cái tên (Key) chỉ được xuất hiện một lần duy nhất, giúp việc quản lý trở nên cực kỳ chính xác và không bao giờ bị nhầm lẫn giữa các báu vật với nhau.",
      concept: "Trong ngôn ngữ C++, `std::set` và `std::map` là hai cấu trúc dữ liệu cực kỳ mạnh mẽ và linh hoạt thuộc thư viện chuẩn STL. `std::set` là một tập hợp các phần tử mà mỗi phần tử là duy nhất (không có sự trùng lặp) và chúng luôn được tự động sắp xếp theo một thứ tự xác định (thường là tăng dần). Trong khi đó, `std::map` là một tập hợp các cặp Khóa - Giá trị (Key - Value), cho phép bạn ánh xạ một thông tin này sang một thông tin khác một cách nhanh chóng. Cả hai cấu trúc này đều được triển khai dựa trên cấu trúc cây cân bằng (thường là cây Đỏ-Đen), giúp cho các thao tác tìm kiếm, thêm mới và xóa phần tử đều đạt được tốc độ cực kỳ ấn tượng là O(log N), ngay cả khi bạn đang xử lý hàng triệu bản ghi dữ liệu.",
      idea: "Ý tưởng cốt lõi của Set và Map là giúp lập trình viên quản lý dữ liệu một cách có hệ thống và tối ưu hóa việc tra cứu. Thay vì phải duyệt qua toàn bộ mảng để tìm một phần tử (mất thời gian O(N)), Set và Map cho phép bạn tìm thấy thứ mình cần chỉ trong 'nháy mắt' nhờ vào cấu trúc cây thông minh. Hãy coi Set như một bộ lọc tự động giúp loại bỏ mọi sự trùng lặp phiền toái, và coi Map như một cuốn từ điển vạn năng giúp bạn kết nối các mảnh thông tin lại với nhau. Việc làm chủ hai cấu trúc dữ liệu này sẽ nâng tầm kỹ năng lập trình của bạn, giúp bạn giải quyết được những bài toán phức tạp về quản lý dữ liệu và tối ưu hóa hiệu suất chương trình một cách chuyên nghiệp nhất.",
      example: "// Ví dụ minh họa về Set\nset<int> s = {5, 2, 8, 2, 5};\n// Kết quả trong Set s sẽ chỉ còn: {2, 5, 8} (Đã lọc trùng và sắp xếp)\n\n// Ví dụ minh họa về Map\nmap<string, int> scores;\nscores[\"An\"] = 95;\nscores[\"Bình\"] = 88;\n// \"An\" là Khóa (Key), 95 là Giá trị (Value) tương ứng.",
      code: "#include <iostream>\n#include <map>\n#include <set>\n#include <string>\nusing namespace std;\n\nint main() {\n    cout << \"--- KHÁM PHÁ SỨC MẠNH CỦA SET ---\" << endl;\n    set<int> s;\n    s.insert(30);\n    s.insert(10);\n    s.insert(20);\n    s.insert(10); // Thêm số 10 lần nữa, Set sẽ tự động bỏ qua\n\n    cout << \"Các phần tử trong Set (đã tự động sắp xếp): \";\n    for(int x : s) cout << x << \" \"; \n    cout << \"\\nSố lượng phần tử thực tế: \" << s.size() << endl;\n\n    cout << \"\\n--- KHÁM PHÁ SỨC MẠNH CỦA MAP ---\" << endl;\n    map<string, string> dictionary;\n    dictionary[\"Apple\"] = \"Quả táo\";\n    dictionary[\"Book\"] = \"Cuốn sách\";\n    dictionary[\"Code\"] = \"Mã nguồn\";\n\n    string key = \"Apple\";\n    cout << \"Nghĩa của từ '\" << key << \"' là: \" << dictionary[key] << endl;\n\n    // Kiểm tra sự tồn tại của một từ\n    if(dictionary.count(\"Laptop\")) {\n        cout << \"Tìm thấy Laptop!\" << endl;\n    } else {\n        cout << \"Không tìm thấy từ 'Laptop' trong từ điển.\" << endl;\n    }\n\n    return 0;\n}",
      output: "--- KHÁM PHÁ SỨC MẠNH CỦA SET ---\nCác phần tử trong Set (đã tự động sắp xếp): 10 20 30 \nSố lượng phần tử thực tế: 3\n\n--- KHÁM PHÁ SỨC MẠNH CỦA MAP ---\nNghĩa của từ 'Apple' la: Quả táo\nKhông tìm thấy từ 'Laptop' trong từ điển.",
      explanation: "Trong chương trình minh họa trên, chúng ta thấy rõ sự khác biệt: \n1. Với Set: Mặc dù chúng ta chèn số 10 hai lần, nhưng khi in ra, Set chỉ giữ lại một số 10 duy nhất và các số 10, 20, 30 đã được tự động sắp xếp tăng dần dù thứ tự chèn là khác nhau. \n2. Với Map: Chúng ta sử dụng toán tử `[]` để gán giá trị cho các khóa chuỗi. Khi truy cập `dictionary[\"Apple\"]`, Map sẽ trả về giá trị tương ứng là 'Quả táo' cực kỳ nhanh chóng. Hàm `count()` là một công cụ hữu ích để kiểm tra xem một khóa có tồn tại trong Map hay không trước khi chúng ta thực hiện các thao tác khác, giúp tránh việc vô tình tạo ra các khóa mới không mong muốn trong bộ nhớ.",
      simpleExplanation: "Hãy tưởng tượng Set giống như một danh sách khách mời trong một bữa tiệc: Mỗi người chỉ có tên một lần duy nhất trong danh sách, và danh sách được xếp theo bảng chữ cái để bảo vệ cửa dễ dàng kiểm tra. Còn Map thì giống như một chiếc tủ gửi đồ ở siêu thị: Mỗi chiếc chìa khóa (Key) sẽ mở được đúng một ngăn tủ chứa đồ của bạn (Value). Bạn không thể có hai chiếc chìa khóa giống hệt nhau mở hai ngăn khác nhau, và mỗi khi bạn đưa chìa khóa vào, bạn sẽ tìm thấy ngay lập tức món đồ mình đã gửi mà không cần phải lục tung cả cái tủ lên.",
      whenToUse: "Bạn nên sử dụng Set khi cần lọc bỏ các phần tử trùng lặp trong một tập hợp dữ liệu hoặc khi cần duy trì một danh sách các phần tử luôn được sắp xếp. Map là lựa chọn hoàn hảo khi bạn cần xây dựng một hệ thống tra cứu thông tin (như từ điển, danh bạ điện thoại) hoặc khi cần đếm tần suất xuất hiện của các phần tử (với Key là phần tử và Value là số lần xuất hiện). Ngoài ra, hai cấu trúc này còn rất hữu ích trong các bài toán về đồ thị để đánh dấu các đỉnh đã thăm hoặc lưu trữ các mối quan hệ phức tạp giữa các đối tượng dữ liệu khác nhau trong chương trình của bạn.",
      commonMistakes: "1. Lạm dụng toán tử []: Nếu bạn truy cập một khóa không tồn tại bằng `[]`, Map sẽ tự động tạo ra khóa đó với giá trị mặc định (thường là 0 hoặc chuỗi rỗng), làm tiêu tốn bộ nhớ không cần thiết. Hãy dùng `find()` hoặc `count()` để kiểm tra trước.\n2. Quên thư viện: Luôn nhớ `#include <set>` hoặc `#include <map>` ở đầu chương trình.\n3. Nhầm lẫn về hiệu năng: Set và Map thông thường có tốc độ O(log N). Nếu bạn không cần dữ liệu được sắp xếp, hãy sử dụng `unordered_set` hoặc `unordered_map` để đạt được tốc độ O(1) nhanh hơn rất nhiều.\n4. Cố gắng thay đổi Khóa (Key) trực tiếp: Khóa trong Map là bất biến sau khi đã chèn, nếu muốn đổi Khóa, bạn phải xóa cặp cũ và chèn cặp mới.",
      quickTips: "- `s.erase(x)`: Xóa phần tử x khỏi Set.\n- `m.clear()`: Xóa sạch toàn bộ dữ liệu trong Map.\n- `m.size()`: Xem hiện tại có bao nhiêu cặp dữ liệu trong Map.\n- Để duyệt qua Map một cách hiện đại, hãy dùng: `for(auto const& [key, val] : myMap)` (yêu cầu chuẩn C++17 trở lên).\n- Luôn ưu tiên dùng `count()` để kiểm tra sự tồn tại của phần tử vì nó trả về 0 hoặc 1, rất ngắn gọn và rõ ràng.",
      steps: [
        { line: 9, explanation: "Khai báo một Set chứa các số nguyên." },
        { line: 13, explanation: "Thêm số 10 lần thứ hai, Set sẽ tự động bỏ qua vì đã tồn tại." },
        { line: 20, explanation: "Khai báo Map ánh xạ từ chuỗi (Tiếng Anh) sang chuỗi (Tiếng Việt)." },
        { line: 29, explanation: "Sử dụng count() để kiểm tra xem từ khóa có tồn tại hay không mà không làm thay đổi Map." }
      ]
    },
    quizzes: generateQuizzes("l14", "Map & Set"),
    practices: generatePractices("l14", "Map & Set")
  }
];


