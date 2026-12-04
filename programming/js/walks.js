(function () {
  "use strict";

  function w(text, id, kind) {
    var token = { t: text };
    if (id) token.id = id;
    if (kind) token.k = kind;
    return token;
  }

  function step(titleKo, titleEn, ko, en, extra) {
    var item = {
      titleKo: titleKo,
      titleEn: titleEn,
      ko: ko,
      en: en,
      name: [],
      idx: [],
      out: []
    };
    if (extra) {
      Object.keys(extra).forEach(function (key) {
        item[key] = extra[key];
      });
    }
    return item;
  }

  function cell(index, value, shade, to) {
    return { i: String(index), v: String(value), shade: shade || "", to: to || "" };
  }

  function lane(name, captionKo, captionEn, rows) {
    return { name: name, captionKo: captionKo, captionEn: captionEn, rows: rows };
  }

  var py = ["P", "y", "t", "h", "o", "n"];

  function wordLane(hot, captionKo, captionEn) {
    var topHot = hot < 0 ? hot + py.length : hot;
    var top = py.map(function (ch, i) {
      var shade = "";
      if (i === topHot) shade = "hot";
      else if (i < topHot) shade = "in";
      return cell(i, ch, shade);
    });
    var bot = py.map(function (ch, i) {
      var neg = i - py.length;
      return cell(neg, ch, neg === hot ? "hot" : "");
    });
    return lane("word", captionKo, captionEn, hot < 0 ? [top, bot] : [top]);
  }

  var WALKS = {
    io: {
      lines: [
        [w("b"), w(" = "), w("2", "n2", "num")],
        [w("print", "pr", "fn"), w("("), w("\"b =\"", "s1", "str"), w(", "), w("float", "fl", "fn"), w("("), w("b", "b1"), w("))")],
        [w("text"), w(" = "), w("input", "inp", "fn"), w("(\"Enter a number: \")", "prompt", "str")],
        [w("n", "nL"), w(" = "), w("int", "intn", "fn"), w("("), w("text", "tx"), w(")")],
        [w("print", "pr2", "fn"), w("("), w("f\"n={n}\"", "fs", "str"), w(")")],
        [w("# print(\"skip\")", "cmt", "cmt")]
      ],
      steps: [
        step("b에 2를 넣는다", "Store 2 in b", "대입 = 은 비교가 아니다. 오른쪽 정수 2를 계산한 뒤 이름 b에 연결한다. 이 줄만으로는 화면에 아무것도 나오지 않는다. 오른쪽 칸에서 b가 2를 가리키는 상태를 본다.", "Assignment = is not a comparison. The integer 2 on the right is evaluated and bound to the name b. This line alone writes nothing to the screen. The lane shows b referring to 2.", { line: 0, name: ["n2"], lane: lane("b", "b는 정수 2다. 출력은 아직 없다.", "b is the integer 2. There is no output yet.", [[cell("b", "2", "hot", "")]]) }),
        step("print가 한 줄을 쓴다", "print writes one line", "안쪽부터 본다. float(b)는 b의 2를 받아 새 실수 2.0을 만든다. print는 문자열 \"b =\"와 그 2.0을 쉼표로 받아, 기본 sep인 공백 하나로 이어 b = 2.0을 한 줄에 쓴다. 호출의 반환값은 None이지만 이 프로그램은 그 값을 저장하지 않는다.", "Read the inside first. float(b) takes b’s 2 and builds a new float 2.0. print receives the string \"b =\" and that 2.0, joins them with the default sep of one space, and writes b = 2.0 on one line. The call returns None, but this program does not store that return value.", { line: 1, name: ["pr", "fl", "b1"], out: ["s1"] }),
        step("input이 한 줄을 받는다", "input reads one line", "안내 문구 Enter a number: 가 뜬 뒤 입력을 기다린다. 이 종합 예에서는 키보드에 4와 Enter를 친 것으로 둔다. 반환값은 글자 \"4\"이며 이름 text에 담긴다. 숫자처럼 보여도 자료형은 str이라서, 아직 4 + 1 같은 정수 연산에 바로 쓰지 않는다.", "The prompt Enter a number: appears, then input waits. In this combined example the typed line is 4 and Enter. The return value is the characters \"4\", stored in text. Even though it looks numeric, its type is str, so it is not yet used in integer arithmetic such as 4 + 1.", { line: 2, name: ["inp"], idx: ["prompt"] }),
        step("int가 정수로 바꾼다", "int builds an integer", "int(text)는 문자열 \"4\"를 읽어 정수 4를 새로 만든다. 그 결과가 n에 대입된다. text 이름은 여전히 문자열 \"4\"를 가리킨다. 변환은 새 값을 만들 뿐, 인자를 제자리에서 바꾸지 않는다. 이제 n으로는 정수 연산을 할 수 있다.", "int(text) reads the string \"4\" and builds the integer 4. That result is assigned to n. The name text still refers to the string \"4\". Conversion creates a new value; it does not change the argument in place. n can now take part in integer arithmetic.", { line: 3, name: ["tx", "nL"], out: ["intn"], lane: lane("n / text", "n은 정수 4, text는 글자 \"4\"로 남는다.", "n is the integer 4; text remains the characters \"4\".", [[cell("n", "4", "hot", ""), cell("text", "\"4\"", "in", "")]]) }),
        step("f-string을 출력한다", "Print the f-string", "f\"n={n}\"에서 중괄호 안의 n을 먼저 계산한다. n이 4이므로 문자열 값은 \"n=4\"가 된다. 그 문자열을 print가 받아 한 줄을 쓴다. f-string 표기만으로는 출력되지 않고, print가 있어야 터미널에 나타난다.", "In f\"n={n}\", the n inside the braces is evaluated first. Because n is 4, the string value is \"n=4\". print receives that string and writes one line. An f-string alone does not print; print is what makes it appear in the terminal.", { line: 4, name: ["fs"], out: ["pr2"] }),
        step("주석은 건너뛴다", "The comment is skipped", "줄이 # 로 시작하므로 그 줄 전체는 실행되지 않는다. print(\"skip\")은 호출되지 않고, 터미널 출력도 늘어나지 않는다. 주석은 결과를 바꾸지 않고 사람을 위한 메모이거나, 잠시 끈 코드다.", "Because the line starts with #, the whole line is not executed. print(\"skip\") is never called, and the terminal output does not grow. A comment does not change results; it is a note for people, or a line kept out of execution for the moment.", { line: 5, idx: ["cmt"] })
      ],
      terms: [
        [],
        ["b = 2.0"],
        ["b = 2.0", ">Enter a number: 4"],
        ["b = 2.0", ">Enter a number: 4"],
        ["b = 2.0", ">Enter a number: 4", "n=4"],
        ["b = 2.0", ">Enter a number: 4", "n=4"]
      ]
    },
    values: {
      lines: [
        [w("n"), w(" = "), w("9", "nine", "num")],
        [w("n", "nL"), w(" = "), w("n", "nR"), w(" - "), w("2", "two", "num")],
        [w("a"), w(" = "), w("b"), w(" = "), w("2", "both", "num")],
        [w("name"), w(", "), w("age"), w(" = "), w("[\"Ada\", \"20\"]", "pair", "str")],
        [w("print", "pr", "fn"), w("("), w("type", "ty", "fn"), w("("), w("n", "nT"), w("))")]
      ],
      steps: [
        step("n은 9", "n is 9", "오른쪽 정수 9를 이름 n에 연결한다. 대입만으로는 출력이 없다. 이후 줄에서 n을 읽으면 이 9부터 시작한다.", "The integer 9 on the right is bound to the name n. Assignment alone produces no output. Later lines that read n start from this 9.", { line: 0, name: ["nine"], lane: lane("n", "n은 정수 9다.", "n is the integer 9.", [[cell("n", "9", "hot", "")]]) }),
        step("n은 7이 된다", "n becomes 7", "오른쪽을 먼저 계산한다. 그때 n은 아직 9이므로 9 - 2는 7이다. 그 7을 다시 왼쪽 n에 연결한다. 예전의 9와의 연결은 끊긴다. 한 줄 안에서 ‘읽기 → 계산 → 다시 담기’ 순서다.", "The right side runs first. At that moment n is still 9, so 9 - 2 is 7. That 7 is bound back to n on the left. The old link to 9 is dropped. In one line the order is read → compute → store again.", { line: 1, name: ["nR", "two"], out: ["nL"], lane: lane("n", "계산 뒤 n은 7이다.", "After the calculation, n is 7.", [[cell("n", "7", "hot", "")]]) }),
        step("a와 b가 같은 2", "a and b share 2", "연쇄 대입이다. 식 2를 한 번만 계산하고, 그 같은 결과를 a와 b에 차례로 연결한다. 지금은 불변 정수라서 두 이름이 같은 값을 가리키는 상태로 보면 된다.", "This is chained assignment. The expression 2 is evaluated once, and that same result is bound to a and then to b. Here it is an immutable integer, so both names refer to that value.", { line: 2, name: ["both"], lane: lane("a, b", "a와 b는 둘 다 2다.", "Both a and b are 2.", [[cell("a", "2", "hot", ""), cell("b", "2", "in", "")]]) }),
        step("두 칸을 두 이름에 넣는다", "Two cells, two names", "언패킹이다. 왼쪽 이름 개수와 오른쪽 칸 개수가 둘로 같다. 위 숫자 0이 첫 칸이다. 가운데 값이 Ada인 칸은 name으로, 값이 \"20\"인 칸은 age로 간다. \"20\"은 따옴표가 있는 글자라서 정수 20이 아니다.", "This is unpacking. There are two names on the left and two cells on the right. Top number 0 is the first cell. The cell whose value is Ada goes to name; the cell whose value is \"20\" goes to age. \"20\" is quoted text, not the integer 20.", { line: 3, name: ["pair"], lane: lane("[\"Ada\", \"20\"]", "위: 칸 번호. 가운데: 값. 아래: 들어가는 이름.", "Top: index. Middle: value. Bottom: destination name.", [[cell("0", "Ada", "hot", "→ name"), cell("1", "\"20\"", "in", "→ age")]]) }),
        step("type이 int를 출력한다", "type prints int", "이 시점의 n은 앞에서 7로 바뀐 상태다. type(n)은 형 int를 반환하고, print가 그 결과를 <class 'int'> 형태로 한 줄에 쓴다. type 호출은 n의 값을 바꾸지 않는다.", "At this point n is still the 7 from earlier. type(n) returns the type int, and print writes that result as <class 'int'> on one line. Calling type does not change the value of n.", { line: 4, name: ["nT"], out: ["ty", "pr"] })
      ],
      terms: [
        [],
        [],
        [],
        [],
        ["<class 'int'>"]
      ]
    },
    convert: {
      lines: [
        [w("print", null, "fn"), w("("), w("int", "i1", "fn"), w("("), w("9.9", "f99", "num"), w("))")],
        [w("print", null, "fn"), w("("), w("int", "i2", "fn"), w("("), w("\"9\"", "s9", "str"), w("))")],
        [w("print", null, "fn"), w("("), w("float", "fl", "fn"), w("("), w("2", "n2", "num"), w("))")],
        [w("print", null, "fn"), w("("), w("\"a = \"", "sa", "str"), w(" + "), w("str", "st", "fn"), w("("), w("1", "one", "num"), w("))")],
        [w("chars"), w(" = "), w("list", "ls", "fn"), w("("), w("\"ab\"", "ab", "str"), w(")")],
        [w("print", "pc", "fn"), w("("), w("chars", "ch"), w(")")],
        [w("pair"), w(" = "), w("tuple", "tu", "fn"), w("("), w("[1, 2]", "lst", "str"), w(")")],
        [w("print", "pp", "fn"), w("("), w("pair", "pr"), w(")")]
      ],
      steps: [
        step("9.9에서 소수점을 버린다", "Drop the fraction of 9.9", "int는 새 정수를 만든다. 실수 9.9를 넣으면 소수점 아래를 버려 9가 된다. 반올림이 아니라 버림이다. print가 그 9를 한 줄에 쓴다.", "int builds a new integer. Given the float 9.9 it drops the fraction and yields 9. That is truncation, not rounding. print writes that 9 on one line.", { line: 0, name: ["f99"], out: ["i1"] }),
        step("글자 9를 정수로 읽는다", "Read the character 9 as an integer", "인자 \"9\"는 문자열이지만 정수 모양이라 int가 정수 9로 읽는다. 점아 있는 \"9.0\"은 이 단계에서 직접 받지 않는다. 그때는 float를 먼저 거친다.", "The argument \"9\" is a string, but it looks like an integer, so int reads it as 9. A dotted \"9.0\" is not accepted at this step; go through float first.", { line: 1, name: ["s9"], out: ["i2"] }),
        step("2를 2.0으로 바꾼다", "Turn 2 into 2.0", "float(2)는 정수 2와 값이 같아 보여도 자료형이 실수인 새 값 2.0을 만든다. print가 2.0을 출력한다.", "float(2) builds a new value 2.0 that looks like 2 but has float type. print writes 2.0.", { line: 2, name: ["n2"], out: ["fl"] }),
        step("수를 글자로 붙인다", "Join a number as text", "문자열과 수를 + 로 이으려면 형이 같아야 한다. str(1)이 글자 \"1\"을 만들고 \"a = \"와 이어져 \"a = 1\"이 된 뒤 print가 그 줄을 쓴다.", "Joining text and a number with + needs matching types. str(1) makes the characters \"1\", which join to \"a = \" as \"a = 1\", and print writes that line.", { line: 3, name: ["one"], out: ["st", "sa"] }),
        step("글자를 칸으로 옮긴다", "Move characters into cells", "list(\"ab\")는 새 리스트를 만든다. 문자열의 글자 하나가 칸 하나다. 0번 칸 a, 1번 칸 b가 chars에 대입된다. 원본 \"ab\" 문자열은 그대로다.", "list(\"ab\") builds a new list. Each character of the string becomes one cell. Cell 0 is a and cell 1 is b, assigned to chars. The original string \"ab\" is unchanged.", { line: 4, name: ["ab"], out: ["ls"], lane: lane("\"ab\" → chars", "위: 칸 번호. 아래: 그 칸의 글자.", "Top: index. Bottom: character in that cell.", [[cell("0", "a", "hot", "chars[0]"), cell("1", "b", "in", "chars[1]")]]) }),
        step("chars를 출력한다", "Print chars", "print가 리스트 표기 ['a', 'b']를 한 줄에 쓴다. 이 출력은 chars가 가리키는 리스트를 보여 줄 뿐, \"ab\"를 바꾸지 않는다.", "print writes the list notation ['a', 'b'] on one line. That display shows the list chars refers to; it does not change \"ab\".", { line: 5, name: ["ch"], out: ["pc"] }),
        step("리스트를 튜플로 고정한다", "Freeze the list into a tuple", "tuple([1, 2])는 칸 값이 같은 새 튜플 (1, 2)를 만든다. 이 튜플의 칸은 나중에 pair[0] = ... 형태의 대입으로 바꾸지 못한다.", "tuple([1, 2]) builds a new tuple (1, 2) with the same cell values. Those cells cannot later be replaced by an assignment such as pair[0] = ....", { line: 6, name: ["lst"], out: ["tu"] }),
        step("pair를 출력한다", "Print pair", "print가 튜플 표기 (1, 2)를 출력한다. 종합 예시의 변환 흐름이 여기서 끝난다.", "print writes the tuple notation (1, 2). The conversion path of this combined example ends here.", { line: 7, name: ["pr"], out: ["pp"] })
      ],
      terms: [
        ["9"],
        ["9", "9"],
        ["9", "9", "2.0"],
        ["9", "9", "2.0", "a = 1"],
        ["9", "9", "2.0", "a = 1"],
        ["9", "9", "2.0", "a = 1", "['a', 'b']"],
        ["9", "9", "2.0", "a = 1", "['a', 'b']"],
        ["9", "9", "2.0", "a = 1", "['a', 'b']", "(1, 2)"]
      ]
    },
    ops: {
      lines: [
        [w("price"), w(" = "), w("9.0", "x0", "num")],
        [w("print", null, "fn"), w("("), w("price", "xd"), w(" / "), w("2", "d2", "num"), w(")")],
        [w("print", null, "fn"), w("("), w("pow", "pw", "fn"), w("("), w("price", "xp"), w(", "), w("3", "p3", "num"), w("))")],
        [w("n"), w(" = "), w("4", "n4", "num")],
        [w("n", "nL"), w(" *= "), w("2 + 3", "rhs", "num")],
        [w("print", null, "fn"), w("("), w("n", "np"), w(")")],
        [w("print", null, "fn"), w("("), w("2 + 3 * 4", "prec"), w(")")],
        [w("ok"), w(" = "), w("n >= 20", "ge"), w(" and "), w("\"Py\"", "py", "str"), w(" in "), w("\"Python\"", "py2", "str")],
        [w("print", null, "fn"), w("("), w("ok", "okp"), w(")")]
      ],
      steps: [
        step("가격 9.0으로 시작한다", "Start with price 9.0", "반값·거듭제곱·점수 조건에 쓸 실수 price에 9.0을 넣는다. 대입만으로는 출력이 없다.", "Store 9.0 in price for the half-price, power, and score checks that follow. Assignment alone writes nothing.", { line: 0, name: ["x0"], lane: lane("price", "price는 9.0이다.", "price is 9.0.", [[cell("price", "9.0", "hot", "")]]) }),
        step("반값 4.5를 출력한다", "Print half price 4.5", "/ 는 실수 나눗셈이다. price / 2는 4.5이고 print가 그 값을 쓴다. price 자체는 9.0으로 남는다.", "/ is real division. price / 2 is 4.5 and print writes it. price itself stays 9.0.", { line: 1, name: ["xd", "d2"] }),
        step("세 번 곱한 값을 본다", "See the value cubed", "pow(price, 3)은 price ** 3과 같다. 9.0을 세 번 곱한 729.0이 출력된다. 시험에서는 ** 와 pow를 같은 거듭제곱으로 본다.", "pow(price, 3) matches price ** 3. print writes 729.0, nine multiplied three times. On the exam, ** and pow are the same power idea.", { line: 2, name: ["pw", "xp"], idx: ["p3"] }),
        step("점수 n은 4", "Score n is 4", "다음에 배수를 곱해 올릴 점수 n에 4를 넣는다.", "Store 4 in n; the next line will scale it.", { line: 3, name: ["n4"] }),
        step("오른쪽 2 + 3을 먼저 본다", "Read 2 + 3 on the right first", "복합 대입에서도 오른쪽을 먼저 계산한다. 2 + 3이 5가 되고, n *= 5는 n = n * 5라서 n은 20이 된다.", "Even with augmented assignment the right side runs first. 2 + 3 becomes 5, and n *= 5 means n = n * 5, so n becomes 20.", { line: 4, name: ["nL"], idx: ["rhs"], lane: lane("n", "4 * 5 = 20.", "4 * 5 = 20.", [[cell("n", "20", "hot", "")]]) }),
        step("올린 점수 20을 출력한다", "Print the scaled score 20", "print가 20을 출력한다. 이 값이 아래 합격 조건 n >= 20에 쓰인다.", "print writes 20. That value feeds the later check n >= 20.", { line: 5, name: ["np"] }),
        step("곱이 덧셈보다 먼저다", "Multiplication precedes addition", "같은 식 안에서 우선순위를 확인한다. 3 * 4가 먼저 12가 되고 2 + 12는 14다. 괄호가 없으면 이 순서다.", "A bare expression checks precedence. 3 * 4 becomes 12 first, then 2 + 12 is 14. Without parentheses that is the order.", { line: 6, idx: ["prec"] }),
        step("점수와 글자 조건을 한 줄로", "Score and text checks in one line", "n >= 20은 True다. and 오른쪽의 \"Py\" in \"Python\"도 True라서 ok는 True다. 왼쪽이 거짓이면 오른쪽 멤버십은 계산하지 않는다.", "n >= 20 is True. The right side \"Py\" in \"Python\" is also True, so ok is True. If the left side were false, the membership test would be skipped.", { line: 7, name: ["ge", "py2"], idx: ["py"], lane: lane("ok", "양쪽이 참이라 True다.", "Both sides true, so True.", [[cell("ok", "True", "hot", "")]]) }),
        step("최종 ok를 출력한다", "Print final ok", "print가 True를 쓴다. 가격 계산·점수 배율·우선순위·논리·멤버십이 한 흐름으로 이어진 끝이다.", "print writes True. Half price, power, scaling, precedence, logic, and membership close one flow.", { line: 8, name: ["okp"] })
      ],
      terms: [
        [],
        ["4.5"],
        ["4.5", "729.0"],
        ["4.5", "729.0"],
        ["4.5", "729.0"],
        ["4.5", "729.0", "20"],
        ["4.5", "729.0", "20", "14"],
        ["4.5", "729.0", "20", "14"],
        ["4.5", "729.0", "20", "14", "True"]
      ]
    },
    cond: {
      lines: [
        [w("number"), w(" = "), w("5", "five", "num")],
        [w("if ", null, "kw"), w("number < 0", "c1"), w(":")],
        [w("    print", null, "fn"), w("(\"negative\")", "neg", "str")],
        [w("elif ", null, "kw"), w("number == 0", "c2"), w(":")],
        [w("    print", null, "fn"), w("(\"zero\")", "z", "str")],
        [w("elif ", null, "kw"), w("number < 10", "c3"), w(":")],
        [w("    print", "ps", "fn"), w("(\"single\")", "sg", "str")],
        [w("else:", "el", "kw")],
        [w("    print", null, "fn"), w("(\"big\")", "bg", "str")],
        [w("if ", null, "kw"), w("number < 10", "c4"), w(":")],
        [w("    if ", null, "kw"), w("number % 2 == 0", "c5"), w(":")],
        [w("        print", null, "fn"), w("(\"even\")", "ev", "str")],
        [w("    else:", "el2", "kw")],
        [w("        print", "po", "fn"), w("(\"odd\")", "od", "str")]
      ],
      steps: [
        step("number는 5", "number is 5", "이후 조건은 모두 이 5를 본다.", "Every later condition looks at this 5.", { line: 0, name: ["five"], lane: lane("number", "number는 5다.", "number is 5.", [[cell("number", "5", "hot", "")]]) }),
        step("5 < 0은 거짓", "5 < 0 is false", "첫 if의 조건이 거짓이라 print(\"negative\")는 실행하지 않고 다음 elif로 간다.", "The first if is false, so print(\"negative\") does not run and control goes to the next elif.", { line: 1, idx: ["c1"] }),
        step("5 == 0은 거짓", "5 == 0 is false", "이 elif도 거짓이다. zero는 출력되지 않는다.", "This elif is also false. zero is not printed.", { line: 3, idx: ["c2"] }),
        step("5 < 10은 참", "5 < 10 is true", "이 갈래가 참이므로 본문으로 들어간다. 아래 else는 보지 않는다.", "This branch is true, so its body runs. The else below is not tested.", { line: 5, idx: ["c3"] }),
        step("single을 출력한다", "Print single", "print가 single을 출력한다. 같은 if의 else는 실행되지 않는다.", "print writes single. The else of this if does not run.", { line: 6, name: ["ps"], out: ["sg"] }),
        step("바깥 if가 참", "The outer if is true", "5 < 10이 다시 참이라 안쪽 if를 보러 들어간다.", "5 < 10 is true again, so control enters to test the inner if.", { line: 9, idx: ["c4"] }),
        step("5는 짝수가 아니다", "5 is not even", "5 % 2 == 0이 거짓이라 even은 출력하지 않고 안쪽 else로 간다.", "5 % 2 == 0 is false, so even is not printed and control goes to the inner else.", { line: 10, idx: ["c5"] }),
        step("odd를 출력한다", "Print odd", "안쪽 else가 실행되어 odd가 출력된다.", "The inner else runs and odd is printed.", { line: 13, name: ["po"], out: ["od"] })
      ],
      terms: [
        [],
        [],
        [],
        [],
        ["single"],
        ["single"],
        ["single"],
        ["single", "odd"]
      ]
    },
    modules: {
      lines: [
        [w("import ", null, "kw"), w("math", "m"), w(", "), w("random", "r")],
        [w("random.seed", "seed", "fn"), w("("), w("1", "one", "num"), w(")")],
        [w("t"), w(" = "), w("1.0", "xv", "num")],
        [w("print", null, "fn"), w("("), w("round", null, "fn"), w("("), w("math.pi", "pi"), w(", 2))")],
        [w("print", null, "fn"), w("("), w("round", null, "fn"), w("("), w("math.exp", "ex", "fn"), w("(t), 2))")],
        [w("print", null, "fn"), w("("), w("math.log", "lg", "fn"), w("(t))")],
        [w("print", null, "fn"), w("("), w("math.log10", "l10", "fn"), w("(t))")],
        [w("print", null, "fn"), w("("), w("math.sqrt", "sq", "fn"), w("(t))")],
        [w("print", null, "fn"), w("("), w("round", null, "fn"), w("("), w("math.cos", "co", "fn"), w("(t), 2))")],
        [w("print", null, "fn"), w("("), w("round", null, "fn"), w("("), w("math.sin", "si", "fn"), w("(t), 2))")],
        [w("print", null, "fn"), w("("), w("round", null, "fn"), w("("), w("random.random", "rr", "fn"), w("(), 2))")],
        [w("print", null, "fn"), w("("), w("round", null, "fn"), w("("), w("random.uniform", "un", "fn"), w("(1, 10), 2))")],
        [w("print", null, "fn"), w("("), w("random.randrange", "rg1", "fn"), w("(10))")],
        [w("print", null, "fn"), w("("), w("random.randrange", "rg2", "fn"), w("(1, 10))")],
        [w("print", null, "fn"), w("("), w("random.randint", "ri", "fn"), w("(1, 10))")],
        [w("print", null, "fn"), w("("), w("random.choice", "ch", "fn"), w("("), w("\"abc\"", "abc", "str"), w("))")]
      ],
      steps: [
        step("수학·추첨 모듈을 연다", "Open math and random", "한 프로그램에서 원주율·지수·로그와 난수를 같이 쓴다. import로 math와 random 이름을 쓸 수 있게 한다.", "This program uses pi, exp, logs, and random draws together. import makes the names math and random available.", { line: 0, name: ["m", "r"] }),
        step("추첨 결과를 고정한다", "Lock the draw sequence", "이어질 random 호출이 매 실행 같은 값이 되도록 seed(1)을 둔다. 시드가 없으면 아래 추첨 줄의 숫자가 달라질 수 있다.", "seed(1) makes the later random calls match the fixed terminal lines. Without a seed those draw lines can change each run.", { line: 1, name: ["seed"], idx: ["one"] }),
        step("기준값 t는 1.0", "Baseline t is 1.0", "지수·로그·제곱근·삼각비에 넣을 기준값 t에 1.0을 둔다. 각도는 라디안으로 본다. 출력은 아직 없다.", "Store baseline 1.0 in t for exp, log, sqrt, and trig. Angles are in radians. No output yet.", { line: 2, name: ["xv"], lane: lane("t", "이후 math 호출이 이 t를 받는다.", "Later math calls receive this t.", [[cell("t", "1.0", "hot", "")]]) }),
        step("원주율을 소수 둘째 자리로", "Pi to two decimals", "먼저 상수 math.pi를 확인한다. round(..., 2)로 3.14가 출력된다.", "First check the constant math.pi. round(..., 2) prints 3.14.", { line: 3, name: ["pi"] }),
        step("e의 t제곱을 본다", "See e to the power t", "같은 t로 성장을 본다. math.exp(t)는 e^1.0이라 약 e이고, 소수 둘째 자리까지면 2.72다.", "Same t for growth: math.exp(t) is e^1.0, about e, shown as 2.72 to two decimals.", { line: 4, name: ["ex"] }),
        step("자연로그로 되돌아본다", "Natural log undoes exp", "math.log(t)는 밑 e 로그다. t가 1.0이면 결과는 0.0이다. 방금 exp와 짝이 되는 줄이다.", "math.log(t) is the base-e log. For t 1.0 the result is 0.0. It pairs with the exp line above.", { line: 5, name: ["lg"] }),
        step("상용로그도 같은 t", "Common log on the same t", "math.log10(t)는 밑 10이다. t가 1.0이면 역시 0.0이다.", "math.log10(t) uses base 10. For t 1.0 it is also 0.0.", { line: 6, name: ["l10"] }),
        step("제곱근으로 길이를 본다", "Square root as a length check", "math.sqrt(t)는 1.0이다. 기준값의 제곱근을 확인하는 줄이다.", "math.sqrt(t) is 1.0. A quick length-style check on the baseline.", { line: 7, name: ["sq"] }),
        step("코사인(라디안 t)", "Cosine of radian t", "math.cos(t)의 인자는 도(degree)가 아니라 라디안이다. 소수 둘째 자리까지 0.54다.", "math.cos(t) takes radians, not degrees. To two decimals it is 0.54.", { line: 8, name: ["co"] }),
        step("사인(라디안 t)", "Sine of radian t", "이어서 math.sin(t)를 같은 각도로 본다. 소수 둘째 자리까지 0.84다. 여기까지가 수학 장면이다.", "Next, math.sin(t) at the same angle. To two decimals it is 0.84. That ends the math scene.", { line: 9, name: ["si"] }),
        step("추첨 장면: 0 이상 1 미만", "Draw scene: from 0 up to 1", "이제 seed가 고정한 난수 줄이다. random.random()은 0 이상 1 미만 실수이고, 이 시드에서는 소수 둘째 자리 0.13이다.", "Random draws begin under the fixed seed. random.random() is a float in [0, 1), and this seed shows 0.13 to two decimals.", { line: 10, name: ["rr"] }),
        step("1 이상 10 미만 실수 추첨", "Draw a float from 1 up to 10", "random.uniform(1, 10)도 같은 시드 수열의 다음 값이다. 소수 둘째 자리까지 8.63이다.", "random.uniform(1, 10) is the next value in that seeded sequence. To two decimals it is 8.63.", { line: 11, name: ["un"] }),
        step("0 이상 10 미만 정수", "Integer from 0 up to 10", "random.randrange(10)의 끝 10은 빠진다. 이 시드에서는 1이다.", "The stop 10 of random.randrange(10) is excluded. With this seed the value is 1.", { line: 12, name: ["rg1"] }),
        step("1 이상 10 미만 정수", "Integer from 1 up to 10", "random.randrange(1, 10)도 끝은 빠진다. 이 시드에서는 5다. randrange와 randint의 끝 포함 여부가 시험 포인트다.", "random.randrange(1, 10) also excludes the stop. With this seed it is 5. Inclusive stop vs exclusive stop is the exam point versus randint.", { line: 13, name: ["rg2"] }),
        step("1 이상 10 이하 정수", "Integer from 1 through 10", "random.randint(1, 10)은 끝 10을 포함한다. 이 시드에서는 2다.", "random.randint(1, 10) includes the end 10. With this seed the value is 2.", { line: 14, name: ["ri"] }),
        step("글자 묶음에서 하나 고른다", "Pick one character from a bundle", "마지막 추첨으로 random.choice(\"abc\")가 a·b·c 중 하나를 고른다. 이 시드에서는 b다. 수학 확인 뒤 추첨까지가 한 프로그램이다.", "Final draw: random.choice(\"abc\") picks one of a, b, c. With this seed it is b. Math checks then draws form one program.", { line: 15, name: ["ch"], idx: ["abc"] })
      ],
      terms: [
        [],
        [],
        [],
        ["3.14"],
        ["3.14", "2.72"],
        ["3.14", "2.72", "0.0"],
        ["3.14", "2.72", "0.0", "0.0"],
        ["3.14", "2.72", "0.0", "0.0", "1.0"],
        ["3.14", "2.72", "0.0", "0.0", "1.0", "0.54"],
        ["3.14", "2.72", "0.0", "0.0", "1.0", "0.54", "0.84"],
        ["3.14", "2.72", "0.0", "0.0", "1.0", "0.54", "0.84", "0.13"],
        ["3.14", "2.72", "0.0", "0.0", "1.0", "0.54", "0.84", "0.13", "8.63"],
        ["3.14", "2.72", "0.0", "0.0", "1.0", "0.54", "0.84", "0.13", "8.63", "1"],
        ["3.14", "2.72", "0.0", "0.0", "1.0", "0.54", "0.84", "0.13", "8.63", "1", "5"],
        ["3.14", "2.72", "0.0", "0.0", "1.0", "0.54", "0.84", "0.13", "8.63", "1", "5", "2"],
        ["3.14", "2.72", "0.0", "0.0", "1.0", "0.54", "0.84", "0.13", "8.63", "1", "5", "2", "b"]
      ]
    },
    loops: {
      lines: [
        [w("stamina"), w(" = "), w("2", "st2", "num")],
        [w("while ", null, "kw"), w("True", "wtru", "kw"), w(":")],
        [w("    stamina", "stL"), w(" -= "), w("1", "one", "num")],
        [w("    if ", null, "kw"), w("not stamina", "nst"), w(":")],
        [w("        break", "br0", "kw")],
        [w("raw"), w(" = "), w("[70, 40, 85, -1, 90]", "raw")],
        [w("kept"), w(" = "), w("[]", "empty")],
        [w("for ", null, "kw"), w("n"), w(" in "), w("raw", "rfor"), w(":")],
        [w("    if ", null, "kw"), w("n < 0", "neg"), w(":")],
        [w("        break", "br1", "kw")],
        [w("    if ", null, "kw"), w("n < 60", "fail"), w(":")],
        [w("        continue", "ct", "kw")],
        [w("    kept.append", "ap", "fn"), w("("), w("n", "nv"), w(")")],
        [w("total"), w(" = "), w("0", "t0", "num")],
        [w("for ", null, "kw"), w("i, n"), w(" in "), w("enumerate", "en", "fn"), w("(kept, start=1):", "ens")],
        [w("    print", "pe", "fn"), w("("), w("i, n", "pair"), w(")")],
        [w("    total", "tL"), w(" += "), w("n", "tn")],
        [w("print", "pt", "fn"), w("("), w("total", "tf"), w(")")],
        [w("k"), w(" = "), w("0", "k0", "num")],
        [w("while ", null, "kw"), w("k < 2", "kc"), w(":")],
        [w("    k", "kL"), w(" = "), w("k + 1", "kadd")],
        [w("else:", "els", "kw")],
        [w("    print", "pk", "fn"), w("("), w("k", "kv"), w(")")],
        [w("for ", null, "kw"), w("row"), w(" in "), w("range(1, 3)", "rr"), w(":")],
        [w("    for ", null, "kw"), w("col"), w(" in "), w("range(1, 3)", "rc"), w(":")],
        [w("        if ", null, "kw"), w("row == col", "eq"), w(":")],
        [w("            continue", "ct2", "kw")],
        [w("        print", "pp", "fn"), w("("), w("row, col", "rcpair"), w(")")],
        [w("for ", null, "kw"), w("n, tag"), w(" in "), w("zip", "zp", "fn"), w("(kept, [\"A\", \"B\", \"C\"]):", "zargs")],
        [w("    print", "pz", "fn"), w("("), w("tag, n", "zn"), w(")")]
      ],
      steps: [
        step("체력 2로 시작한다", "Start with stamina 2", "이어질 while True가 끝내려면 본문에서 체력을 줄이고 break를 쓸 것이다.", "The coming while True will end by lowering stamina in the body and using break.", { line: 0, name: ["st2"], lane: lane("stamina", "시작 체력은 2다.", "Starting stamina is 2.", [[cell("stamina", "2", "hot", "")]]) }),
        step("while True에 들어간다", "Enter while True", "조건 True는 항상 참이라, 끝나는 일은 본문의 break에 맡긴다.", "The condition True is always true, so ending the loop is left to break in the body.", { line: 1, idx: ["wtru"] }),
        step("체력이 1이 된다", "stamina becomes 1", "stamina -= 1로 2에서 1이 된다. 아직 0이 아니다.", "stamina -= 1 changes 2 into 1. It is not yet 0.", { line: 2, name: ["stL"], lane: lane("stamina", "체력은 1이다.", "stamina is 1.", [[cell("stamina", "1", "hot", "")]]) }),
        step("1은 아직 참이다", "1 is still truthy", "if not stamina는 체력이 0일 때만 참이다. 지금은 본문의 break로 가지 않는다.", "if not stamina is true only when stamina is 0. Break is not taken yet.", { line: 3, idx: ["nst"] }),
        step("다시 while True", "Back to while True", "break가 없었으므로 조건을 다시 본다. True라서 본문에 한 번 더 들어간다.", "There was no break, so the condition is tested again. It is True, so the body runs once more.", { line: 1, idx: ["wtru"] }),
        step("체력이 0이 된다", "stamina becomes 0", "한 번 더 줄여 0이 된다. 다음 if가 참이 된다.", "One more decrement makes it 0. The next if becomes true.", { line: 2, name: ["stL"], lane: lane("stamina", "체력은 0이다.", "stamina is 0.", [[cell("stamina", "0", "hot", "")]]) }),
        step("not 0 이라 break 갈래", "not 0, so take break", "0은 거짓이므로 not stamina가 참이다. break로 간다.", "0 is falsy, so not stamina is true. Control goes to break.", { line: 3, idx: ["nst"] }),
        step("break로 while True 종료", "break ends while True", "조건만으로는 끝나지 않던 반복이 break로 끝난다. 프로그램은 다음 줄로 이어진다.", "The loop that could not end by its condition alone ends with break. The program continues on the next line.", { line: 4, out: ["br0"] }),
        step("점수 목록 raw", "Score list raw", "70, 40, 85, -1, 90이다. -1은 끝 신호로 쓸 것이고, 90은 그 뒤에 있어 읽히지 않을 수 있다.", "The cells are 70, 40, 85, -1, and 90. -1 will be the stop signal, and 90 after it may stay unread.", { line: 5, name: ["raw"], lane: lane("raw", "0이 첫 칸이다.", "0 is the first cell.", [[cell("0", "70", "hot", ""), cell("1", "40", "in", ""), cell("2", "85", "in", ""), cell("3", "-1", "in", ""), cell("4", "90", "in", "")]]) }),
        step("kept는 빈 리스트", "kept is an empty list", "60 이상인 점수만 담을 그릇이다. 지금은 칸이 없다.", "This list will hold only scores of 60 or more. It has no cells yet.", { line: 6, name: ["empty"], lane: lane("kept", "아직 비어 있다.", "It is still empty.", [[cell("kept", "[]", "hot", "")]]) }),
        step("n은 70", "n is 70", "첫 칸 70을 n에 넣고 본문으로 들어간다.", "70 from the first cell is bound to n, and the body runs.", { line: 7, name: ["rfor"], lane: lane("n", "이번 점수는 70이다.", "This score is 70.", [[cell("0", "70", "hot", "→ n")]]) }),
        step("70은 음수가 아니다", "70 is not negative", "끝 신호 검사가 거짓이라 break는 실행되지 않는다.", "The stop-signal test is false, so break does not run.", { line: 8, idx: ["neg"] }),
        step("70은 60 이상이다", "70 is at least 60", "낙제 검사 n < 60이 거짓이라 continue도 실행되지 않는다.", "The fail test n < 60 is false, so continue does not run either.", { line: 10, idx: ["fail"] }),
        step("70을 kept에 넣는다", "Append 70 to kept", "kept.append(n) 뒤 kept는 [70]이다.", "After kept.append(n), kept is [70].", { line: 12, name: ["nv"], out: ["ap"], lane: lane("kept", "합격 점수 하나가 들어갔다.", "One passing score is stored.", [[cell("0", "70", "hot", "")]]) }),
        step("n은 40", "n is 40", "다음 칸 40을 n에 넣는다.", "40 from the next cell is bound to n.", { line: 7, name: ["rfor"], lane: lane("n", "이번 점수는 40이다.", "This score is 40.", [[cell("1", "40", "hot", "→ n")]]) }),
        step("40은 음수가 아니다", "40 is not negative", "break 갈래는 건너뛴다.", "The break branch is skipped.", { line: 8, idx: ["neg"] }),
        step("40은 60 미만이라 continue", "40 is below 60, so continue", "continue가 이번 본문의 append를 건너뛴다. kept는 여전히 [70]이다.", "continue skips append for this pass. kept stays [70].", { line: 10, idx: ["fail"], out: ["ct"], lane: lane("kept", "낙제 점수는 담지 않는다.", "A failing score is not stored.", [[cell("0", "70", "in", "")]]) }),
        step("n은 85", "n is 85", "다음 칸 85를 n에 넣는다.", "85 from the next cell is bound to n.", { line: 7, name: ["rfor"], lane: lane("n", "이번 점수는 85다.", "This score is 85.", [[cell("2", "85", "hot", "→ n")]]) }),
        step("85를 kept에 넣는다", "Append 85 to kept", "음수도 아니고 60 이상이므로 append까지 간다. kept는 [70, 85]다.", "It is neither negative nor below 60, so append runs. kept is [70, 85].", { line: 12, name: ["nv"], out: ["ap"], lane: lane("kept", "합격 점수가 두 개다.", "There are two passing scores.", [[cell("0", "70", "in", ""), cell("1", "85", "hot", "")]]) }),
        step("n은 -1", "n is -1", "끝 신호 -1이 n에 들어온다. 뒤의 90은 아직 보지 않았다.", "The stop signal -1 is bound to n. The later 90 has not been seen.", { line: 7, name: ["rfor"], lane: lane("n", "음수 끝 신호다.", "A negative stop signal.", [[cell("3", "-1", "hot", "→ n")]]) }),
        step("음수라 break", "Negative, so break", "n < 0이 참이라 이 for를 즉시 끝낸다. 90은 읽지 않는다.", "n < 0 is true, so this for ends at once. 90 stays unread.", { line: 8, idx: ["neg"], out: ["br1"] }),
        step("합 total은 0", "total starts at 0", "kept에 모은 점수만 더할 준비다.", "Ready to add only the scores gathered in kept.", { line: 13, name: ["t0"] }),
        step("번호 1과 70", "Index 1 and 70", "enumerate(kept, start=1)의 첫 쌍이다. start=1이라 화면 번호가 1부터다.", "This is the first pair from enumerate(kept, start=1). Because start is 1, the display index begins at 1.", { line: 14, name: ["en"], idx: ["ens"], lane: lane("enumerate", "위는 번호, 아래는 점수다.", "Top is the index, bottom is the score.", [[cell("1", "70", "hot", "→ i, n"), cell("2", "85", "in", "→ i, n")]]) }),
        step("1 70을 출력한다", "Print 1 70", "print(i, n)이 1 70을 한 줄로 쓴다.", "print(i, n) writes 1 70 on one line.", { line: 15, name: ["pair"], out: ["pe"] }),
        step("total에 70을 더한다", "Add 70 to total", "합이 0에서 70이 된다.", "The sum changes from 0 to 70.", { line: 16, name: ["tL", "tn"], lane: lane("total", "합은 70이다.", "The sum is 70.", [[cell("total", "70", "hot", "")]]) }),
        step("번호 2와 85", "Index 2 and 85", "다음 쌍은 (2, 85)다.", "The next pair is (2, 85).", { line: 14, name: ["en"] }),
        step("2 85를 출력한다", "Print 2 85", "print가 2 85를 출력한다.", "print writes 2 85.", { line: 15, name: ["pair"], out: ["pe"] }),
        step("total에 85를 더한다", "Add 85 to total", "70 + 85이므로 total은 155다.", "70 + 85 makes total 155.", { line: 16, name: ["tL", "tn"], lane: lane("total", "합은 155다.", "The sum is 155.", [[cell("total", "155", "hot", "")]]) }),
        step("합 155를 출력한다", "Print the sum 155", "enumerate 반복이 칸을 모두 돌아 평범하게 끝난 뒤, 합을 출력한다.", "After enumerate finished every cell normally, the sum is printed.", { line: 17, name: ["tf"], out: ["pt"] }),
        step("k는 0", "k is 0", "while else를 보여 줄 카운터다.", "A counter for the while-else example.", { line: 18, name: ["k0"] }),
        step("0 < 2라서 본문으로", "0 < 2, enter the body", "조건이 참이라 k를 올린다.", "The condition is true, so k will be raised.", { line: 19, idx: ["kc"] }),
        step("k는 1", "k becomes 1", "k + 1을 다시 넣고 조건을 다시 본다.", "k + 1 is stored, then the condition is tested again.", { line: 20, name: ["kL"], lane: lane("k", "k는 1이다.", "k is 1.", [[cell("k", "1", "hot", "")]]) }),
        step("k는 2", "k becomes 2", "1 < 2가 참이라 한 번 더 본문을 실행한다.", "1 < 2 is true, so the body runs once more.", { line: 20, name: ["kL"], lane: lane("k", "k는 2다.", "k is 2.", [[cell("k", "2", "hot", "")]]) }),
        step("2 < 2는 거짓, else로", "2 < 2 is false, go to else", "break 없이 조건이 거짓이 되었으므로 while의 else가 실행된다.", "The condition became false without break, so the while else runs.", { line: 19, idx: ["kc"] }),
        step("else가 2를 출력한다", "else prints 2", "평범하게 끝났다는 표시로 print(k)가 2를 출력한다.", "print(k) writes 2 to mark a normal end.", { line: 22, name: ["kv"], out: ["pk"] }),
        step("바깥 row는 1", "Outer row is 1", "range(1, 3)이라 row는 1 다음에 2다. 끝 3은 빠진다.", "range(1, 3) gives row 1 then 2. Stop 3 is excluded.", { line: 23, name: ["rr"] }),
        step("안쪽 col는 1", "Inner col is 1", "row가 1로 고정된 채 안쪽 range(1, 3)이 시작된다.", "With row fixed at 1, the inner range(1, 3) starts.", { line: 24, name: ["rc"] }),
        step("row와 col가 같아 continue", "row equals col, continue", "1 == 1이라 continue가 출력 줄을 건너뛴다.", "1 == 1, so continue skips the print line.", { line: 25, idx: ["eq"], out: ["ct2"] }),
        step("안쪽 col는 2", "Inner col is 2", "안쪽의 다음 값이다.", "This is the next inner value.", { line: 24, name: ["rc"] }),
        step("1 2를 출력한다", "Print 1 2", "row와 col가 다르므로 print가 1 2를 출력한다.", "row and col differ, so print writes 1 2.", { line: 27, name: ["rcpair"], out: ["pp"] }),
        step("바깥 row는 2", "Outer row is 2", "안쪽이 끝났으므로 바깥이 다음 칸 2로 간다. 안쪽은 다시 1부터다.", "The inner loop finished, so the outer loop moves to 2. The inner loop restarts at 1.", { line: 23, name: ["rr"] }),
        step("2 1을 출력한다", "Print 2 1", "row 2, col 1은 서로 달라 출력된다. 그다음 col 2는 같아서 continue로 건너뛴다.", "row 2 and col 1 differ, so they are printed. The later col 2 matches row and is skipped by continue.", { line: 27, name: ["rcpair"], out: ["pp"] }),
        step("zip으로 점수에 표 붙이기", "Label scores with zip", "kept는 [70, 85]이고 표는 A, B, C다. 짧은 kept 길이만큼만 짝이 생긴다.", "kept is [70, 85] and the tags are A, B, C. Pairs stop at the shorter length, kept.", { line: 28, name: ["zp"], idx: ["zargs"], lane: lane("zip", "짧은 쪽 길이만큼만 짝이다.", "Pairs match the shorter length.", [[cell("0", "70/A", "hot", ""), cell("1", "85/B", "in", ""), cell("2", "C", "out", "no pair")]]) }),
        step("A 70을 출력한다", "Print A 70", "첫 짝 tag=A, n=70이다.", "The first pair is tag=A, n=70.", { line: 29, name: ["zn"], out: ["pz"] }),
        step("B 85를 출력한다", "Print B 85", "둘째 짝을 출력하고, C는 짝이 없어 여기서 프로그램이 끝난다.", "The second pair is printed. C has no partner, so the program ends here.", { line: 29, name: ["zn"], out: ["pz"] })
      ],
      terms: [
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        ["1 70"],
        ["1 70"],
        ["1 70"],
        ["1 70", "2 85"],
        ["1 70", "2 85"],
        ["1 70", "2 85", "155"],
        ["1 70", "2 85", "155"],
        ["1 70", "2 85", "155"],
        ["1 70", "2 85", "155"],
        ["1 70", "2 85", "155"],
        ["1 70", "2 85", "155"],
        ["1 70", "2 85", "155", "2"],
        ["1 70", "2 85", "155", "2"],
        ["1 70", "2 85", "155", "2"],
        ["1 70", "2 85", "155", "2"],
        ["1 70", "2 85", "155", "2"],
        ["1 70", "2 85", "155", "2", "1 2"],
        ["1 70", "2 85", "155", "2", "1 2"],
        ["1 70", "2 85", "155", "2", "1 2", "2 1"],
        ["1 70", "2 85", "155", "2", "1 2", "2 1"],
        ["1 70", "2 85", "155", "2", "1 2", "2 1", "A 70"],
        ["1 70", "2 85", "155", "2", "1 2", "2 1", "A 70", "B 85"]
      ]
    },
    indexing: {
      lines: [
        [w("word"), w(" = "), w("\"Python\"", "w0", "str")],
        [w("print", null, "fn"), w("("), w("word", "wA"), w("["), w("0", "i0", "num"), w("])")],
        [w("print", null, "fn"), w("("), w("word", "wB"), w("["), w("-1", "i1", "num"), w("])")],
        [w("nums"), w(" = "), w("[10, 20, 30, 40]", "arr")],
        [w("print", null, "fn"), w("("), w("nums", "nA"), w("["), w("3", "i3", "num"), w("])")],
        [w("print", null, "fn"), w("("), w("word", "wC"), w("["), w("1:-1", "sl"), w("])")],
        [w("print", null, "fn"), w("("), w("len", "ln", "fn"), w("("), w("word", "wE"), w("))")]
      ],
      steps: [
        step("word는 \"Python\"", "word is \"Python\"", "여섯 글자를 word에 넣는다. 번호는 0부터 5까지다.", "Six characters are stored in word. The indexes run from 0 through 5.", { line: 0, name: ["w0"], lane: lane("word", "칸은 6개. 마지막 번호는 5다.", "There are 6 cells. The last index is 5.", [[cell("0", "P", "in", ""), cell("1", "y", "", ""), cell("2", "t", "", ""), cell("3", "h", "", ""), cell("4", "o", "", ""), cell("5", "n", "hot", "")]]) }),
        step("0은 첫 칸 P", "0 is the first cell, P", "이름을 찾은 뒤 번호 0을 본다. 0은 첫 칸이고 문자는 P다. print가 P를 출력한다.", "The name is found, then index 0 is read. 0 is the first cell and the character is P. print writes P.", { line: 1, name: ["wA"], idx: ["i0"], lane: lane("word[0]", "0이 첫 칸이다.", "0 is the first cell.", [[cell("0", "P", "hot", ""), cell("1", "y", "in", ""), cell("2", "t", "", ""), cell("3", "h", "", ""), cell("4", "o", "", ""), cell("5", "n", "", "")]]) }),
        step("-1은 마지막 n", "-1 is the last cell, n", "음수는 뒤에서 센다. -1은 n이다. print가 n을 출력한다.", "A negative index counts from the back. -1 is n. print writes n.", { line: 2, name: ["wB"], idx: ["i1"], lane: lane("word[-1]", "앞에서 세면 5번, 뒤에서 세면 -1이다.", "From the front this cell is 5. From the back it is -1.", [[cell("5", "n", "hot", ""), cell("-1", "n", "in", "")]]) }),
        step("nums는 네 칸", "nums has four cells", "10, 20, 30, 40을 nums에 넣는다.", "10, 20, 30, and 40 are stored in nums.", { line: 3, name: ["arr"], lane: lane("nums", "칸이 4개여도 마지막 번호는 3이다.", "Four cells still end at index 3.", [[cell("0", "10", "in", "1번째"), cell("1", "20", "in", "2번째"), cell("2", "30", "in", "3번째"), cell("3", "40", "hot", "4번째")]]) }),
        step("3은 네 번째 칸 40", "3 is the fourth cell, 40", "0, 1, 2 다음이 3이므로 네 번째 칸이다. print가 40을 출력한다.", "3 comes after 0, 1, and 2, so it is the fourth cell. print writes 40.", { line: 4, name: ["nA"], idx: ["i3"] }),
        step("1부터 -1 직전까지", "From 1 up to -1", "시작 1은 포함하고 끝 -1은 빠진다. n 앞에서 멈추므로 ytho가 출력된다.", "Start 1 is included and stop -1 is excluded. The slice stops before n, so ytho is printed.", { line: 5, name: ["wC"], idx: ["sl"], lane: lane("word[1:-1]", "P는 시작 전이라 빠지고, n은 끝이라 빠진다.", "P is before the start. n is the stop, so it is left out.", [[cell("0", "P", "out", ""), cell("1", "y", "hot", ""), cell("2", "t", "in", ""), cell("3", "h", "in", ""), cell("4", "o", "in", ""), cell("-1", "n", "out", "")]]) }),
        step("len은 칸의 개수", "len is the number of cells", "len(word)는 6이다. 마지막 번호는 6이 아니라 5다.", "len(word) is 6. The last index is 5, not 6.", { line: 6, name: ["wE"], out: ["ln"] })
      ],
      terms: [
        [],
        ["P"],
        ["P", "n"],
        ["P", "n"],
        ["P", "n", "40"],
        ["P", "n", "40", "ytho"],
        ["P", "n", "40", "ytho", "6"]
      ]
    },
    strings: {
      lines: [
        [w("raw"), w(" = "), w("\"  Python  \"", "raws", "str")],
        [w("name", "sL"), w(" = "), w("raw.strip()", "st")],
        [w("key"), w(" = "), w("name.lower()", "low")],
        [w("print", "p1", "fn"), w("("), w("key", "k1"), w(")")],
        [w("code"), w(" = "), w("\"a.b\".replace(\".\", \"\")", "rp")],
        [w("tag"), w(" = "), w("\"-\".join(\"AB\")", "jn")],
        [w("parts"), w(" = "), w("\"a,b,c\".split(\",\", 1)", "sp")],
        [w("print", "p2", "fn"), w("("), w("code", "c1"), w(", "), w("tag", "t1"), w(", "), w("parts", "pt"), w(")")],
        [w("print", "p3", "fn"), w("("), w("\"Pi = {:.2f}\".format(3.14159)", "fm"), w(")")]
      ],
      steps: [
        step("입력 raw에 양끝 공백", "raw has end spaces", "사용자가 친 이름처럼 양끝에 공백이 있는 \"  Python  \"을 raw에 넣는다. 가운데 글자는 그대로다. 출력은 아직 없다.", "Like a typed name, raw holds \"  Python  \" with spaces at both ends. The middle letters stay. There is no output yet.", { line: 0, name: ["raws"], lane: lane("raw", "양끝에 공백이 있다.", "Spaces sit at both ends.", [[cell("raw", "\"  Python  \"", "hot", "")]]) }),
        step("strip한 결과를 name에", "Store strip result in name", "raw.strip()은 양쪽 공백만 뺀 새 문자열 Python을 반환한다. 그 결과를 name에 넣는다. raw는 예전 글자 그대로다. 가운데는 건드리지 않는다.", "raw.strip() returns a new string Python with only the end spaces removed. That result is stored in name. raw keeps the old text. The middle is untouched.", { line: 1, name: ["st"], out: ["sL"], lane: lane("name", "공백이 빠진 Python이다.", "Python without the end spaces.", [[cell("name", "Python", "hot", ""), cell("raw", "그대로", "in", "")]]) }),
        step("비교용 key를 소문자로", "Build a lowercase key", "name.lower()는 새 문자열 python이다, name은 Python으로 남는다. 대소문자 없이 비교할 때 쓸 key에 담는다. 아직 print는 없다.", "name.lower() is a new string python; name stays Python. Store it in key for a case-free lookup. No print yet.", { line: 2, name: ["low"], lane: lane("key", "소문자 키다.", "A lowercase key.", [[cell("key", "python", "hot", ""), cell("name", "Python", "in", "")]]) }),
        step("key를 출력한다", "Print key", "print가 python을 한 줄에 쓴다. 정리·소문자화한 뒤의 조회 키를 확인하는 줄이다.", "print writes python on one line. This checks the cleaned lookup key.", { line: 3, name: ["k1"], out: ["p1"] }),
        step("버전 코드에서 점을 뺀다", "Drop dots from a version code", "\"a.b\".replace(\".\", \"\")는 점을 빈 문자열로 바꾼 새 문자열 ab를 만들고 code에 넣는다. 원본 글자 식은 그대로 두고 결과만 담는다.", "\"a.b\".replace(\".\", \"\") builds ab and stores it in code. The literal is left alone; only the result is kept.", { line: 4, name: ["rp"], lane: lane("code", "점이 빠진 ab다.", "ab with the dots removed.", [[cell("code", "ab", "hot", "")]]) }),
        step("태그 A-B를 만든다", "Build tag A-B", "\"-\".join(\"AB\")는 구분자 - 를 A와 B 사이에 끼운 A-B를 만들어 tag에 넣는다.", "\"-\".join(\"AB\") places - between A and B and stores A-B in tag.", { line: 5, name: ["jn"], lane: lane("tag", "글자 사이에 - 가 들어간다.", "- sits between the letters.", [[cell("0", "A", "in", ""), cell("1", "B", "hot", "→ A-B")]]) }),
        step("CSV를 한 번만 가른다", "Split CSV only once", "\"a,b,c\".split(\",\", 1)은 첫 쉼표에서만 잘라 parts에 ['a', 'b,c']를 넣는다. 나머지 쉼표는 두 번째 칸 글자로 남는다.", "\"a,b,c\".split(\",\", 1) splits only on the first comma, so parts is ['a', 'b,c']. The later comma stays inside the second cell.", { line: 6, name: ["sp"], lane: lane("parts", "칸이 두 개다.", "Two cells.", [[cell("0", "a", "hot", ""), cell("1", "b,c", "in", "")]]) }),
        step("코드·태그·조각을 출력한다", "Print code, tag, and parts", "한 print가 code, tag, parts를 공백으로 이어 쓴다. 터미널에는 ab A-B ['a', 'b,c'] 형태다.", "One print writes code, tag, and parts separated by spaces: ab A-B ['a', 'b,c'].", { line: 7, name: ["c1", "t1", "pt"], out: ["p2"] }),
        step("안내 문구에 소수 자리를 맞춘다", "Format decimals in a label", "\"Pi = {:.2f}\".format(3.14159)는 소수 둘째 자리로 반올림한 새 문자열 Pi = 3.14를 만들고 print가 쓴다. 표기 정리 흐름의 마지막 줄이다.", "\"Pi = {:.2f}\".format(3.14159) builds Pi = 3.14 rounded to two decimals, and print writes it. Last line of the cleanup flow.", { line: 8, name: ["fm"], out: ["p3"] })
      ],
      terms: [
        [],
        [],
        [],
        ["python"],
        ["python"],
        ["python"],
        ["python"],
        ["python", "ab A-B ['a', 'b,c']"],
        ["python", "ab A-B ['a', 'b,c']", "Pi = 3.14"]
      ]
    },
    funcs: {
      lines: [
        [w("count", "c0"), w(" = "), w("0", "z", "num")],
        [w("def ", null, "kw"), w("bump", "bn"), w("("), w("step=1", "defp"), w("):")],
        [w("    global ", null, "kw"), w("count", "cg")],
        [w("    count", "c1"), w(" = "), w("count + step", "add")],
        [w("    return ", null, "kw"), w("count", "r1")],
        [w("def ", null, "kw"), w("total", "tn"), w("("), w("*nums", "args"), w("):")],
        [w("    s", "s0"), w(" = "), w("0", "sz", "num")],
        [w("    for ", null, "kw"), w("n", "nL"), w(" in "), w("nums", "nu"), w(":")],
        [w("        s", "s1"), w(" += "), w("n", "n2")],
        [w("    return ", null, "kw"), w("s", "rs")],
        [w("def ", null, "kw"), w("factorial", "fn"), w("("), w("n", "pn"), w("):")],
        [w("    if ", null, "kw"), w("n == 0", "base"), w(":")],
        [w("        return ", null, "kw"), w("1", "one", "num")],
        [w("    return ", null, "kw"), w("n * factorial(n - 1)", "rec")],
        [w("print", "p1", "fn"), w("("), w("bump()", "c1a"), w(")")],
        [w("print", "p2", "fn"), w("("), w("bump(2)", "c2a"), w(")")],
        [w("print", "p3", "fn"), w("("), w("total(1, 2, 3)", "ct"), w(")")],
        [w("print", "p4", "fn"), w("("), w("sorted([\"bb\", \"a\"], key=lambda s: len(s))", "sk"), w(")")],
        [w("print", "p5", "fn"), w("("), w("factorial(4)", "cf"), w(")")],
        [w("print", "p6", "fn"), w("("), w("count", "cend"), w(")")]
      ],
      steps: [
        step("전역 count는 0", "Global count is 0", "모듈 최상위에서 정수 0을 이름 count에 연결한다. 이 줄은 함수 밖이므로 count는 전역이다. 대입만으로는 터미널에 아무것도 쓰지 않는다. 나중에 bump가 이 값을 읽고 고치며, 마지막 print(count)도 같은 전역을 본다.", "At module top level the integer 0 is bound to the name count. Outside any function, that name is global. Assignment alone writes nothing to the terminal. Later bump will read and edit this value, and the final print(count) will see the same global.", { line: 0, name: ["c0"], idx: ["z"], lane: lane("count", "아직 함수는 실행되지 않았다.", "No function has run yet.", [[cell("count", "0", "hot", "")]]) }),
        step("def는 본문을 실행하지 않는다", "def does not run the body", "def bump(...)는 함수 객체를 만들어 이름 bump에 붙일 뿐이다. 들여쓴 global·대입·return 줄은 지금 실행되지 않는다. step=1은 기본값 매개변수라서, 나중에 bump()처럼 인자를 빼먹으면 parameter step에 1이 들어간다. bump(2)처럼 인자를 주면 그 값이 step을 채운다.", "def bump(...) only builds a function object and binds the name bump. The indented global, assignment, and return lines do not run now. step=1 is a default parameter: a later call bump() with no argument fills step with 1; bump(2) fills step with that argument instead.", { line: 1, name: ["bn"], idx: ["defp"] }),
        step("global로 전역을 고칠 준비", "global prepares to edit the global", "본문의 global count는 선언이다. 이 함수 안에서 count에 대입할 때 새 지역 이름을 만들지 말고, 위에서 만든 전역 count를 쓰라는 뜻이다. global만으로는 값이 바뀌지 않는다. 아직 bump를 호출하지 않았으므로 전역 count는 0이다.", "global count in the body is a declaration: assignments to count inside this function must use the module-level count, not create a new local. The declaration alone does not change any value. bump has not been called yet, so global count is still 0.", { line: 2, name: ["cg"], lane: lane("count", "선언만 있고 값은 그대로 0이다.", "Only a declaration so far; the value stays 0.", [[cell("count", "0", "hot", "")]]) }),
        step("호출되면 전역을 더하고 반환한다", "When called: add, then return", "이 두 줄은 정의 시점이 아니라 bump가 호출될 때 순서대로 돈다. 오른쪽 count + step을 먼저 계산한 뒤 전역 count에 다시 넣고, return count가 그 새 값을 호출한 곳으로 보낸다. print(bump(...))는 그 반환값을 받아 한 줄을 쓴다. void가 아니라 값을 돌려주는 함수다.", "These two lines run only when bump is called, in order. The right side count + step is evaluated first, bound back to global count, then return count sends that new value to the caller. print(bump(...)) receives that return value and writes one line. This is value-returning, not void.", { line: 3, name: ["c1"], idx: ["add"], out: ["r1"] }),
        step("*nums가 인자를 튜플로 모은다", "*nums packs arguments into a tuple", "def total(*nums)도 함수만 만든다. 본문의 for는 아직 돌지 않는다. *nums는 호출 때 남은 위치 인자를 튜플 parameter nums에 담는다. 나중에 total(1, 2, 3)이면 nums는 (1, 2, 3)이 된다. parameter 이름은 nums이고, 넘기는 값 1·2·3이 argument다.", "def total(*nums) likewise only defines the function; the for in the body does not run yet. *nums packs leftover positional arguments into the tuple parameter nums. A later call total(1, 2, 3) makes nums the tuple (1, 2, 3). The parameter name is nums; the values 1, 2, and 3 are the arguments.", { line: 5, name: ["tn"], idx: ["args"] }),
        step("지역 s에 for로 합을 모은다", "Local s accumulates with for", "호출될 때 지역 s를 0으로 두고, nums의 각 원소를 n에 넣으며 s += n으로 더한다. 다 더한 뒤 return s가 합을 호출한 곳으로 보낸다. s와 n은 total 안의 지역이라 전역 count와는 섞이지 않는다. 정의만 읽은 단계이므로 출력은 아직 없다.", "When called, local s starts at 0; each element of nums is bound to n and added with s += n. Then return s sends the sum to the caller. s and n are local to total, so they do not mix with global count. This step only reads the definition, so there is still no output.", { line: 6, name: ["s0"], idx: ["sz", "nu"] }),
        step("factorial과 재귀 기저", "factorial and the recursive base", "def factorial(n)도 이름만 붙인다. 본문은 호출될 때 실행된다. if n == 0이면 return 1이 기저 사례다. 더 작은 인자로 자기 자신을 부르던 사슬이 여기서 멈춘다. n이 0이 아니면 return n * factorial(n - 1)로 한 칸 작은 호출을 기다린 뒤 곱한다.", "def factorial(n) only binds the name; the body runs on a call. if n == 0: return 1 is the base case that stops the chain of self-calls with a smaller argument. When n is not 0, return n * factorial(n - 1) waits for the smaller call, then multiplies.", { line: 10, name: ["fn"], idx: ["pn", "base"], out: ["one"] }),
        step("bump() — 기본값 step=1", "bump() — default step=1", "안쪽 bump()부터 본다. 인자가 없으므로 step은 기본값 1이다. global 선언 덕분에 count = count + step이 전역을 0에서 1로 바꾸고, return이 1을 돌려준다. 바깥 print가 그 1을 한 줄에 쓴다. 호출이 본문으로 들어갔다가 이 print 줄로 돌아온다.", "Read the inside first: bump() has no argument, so step is the default 1. Thanks to global, count = count + step changes the global from 0 to 1, and return sends 1. Outer print writes that 1 on one line. Control enters the body and returns to this print line.", { line: 14, name: ["c1a"], out: ["p1"], lane: lane("count", "전역이 1로 바뀌었다.", "The global is now 1.", [[cell("count", "1", "hot", "")]]) }),
        step("bump(2) — 위치 인자 2", "bump(2) — positional argument 2", "이번 호출은 인자 2를 parameter step에 넣는다. 전역 count는 직전 값 1에 2를 더해 3이 되고, 반환값 3을 print가 쓴다. 같은 bump를 인자만 바꿔 재사용한 것이다. 터미널에는 앞줄 1 아래에 3이 쌓인다.", "This call fills parameter step with argument 2. Global count becomes 1 + 2 = 3, and print writes the returned 3. The same bump is reused with a different argument. The terminal keeps the earlier 1 and adds 3 beneath it.", { line: 15, name: ["c2a"], out: ["p2"], lane: lane("count", "전역이 3이다.", "The global is 3.", [[cell("count", "3", "hot", "")]]) }),
        step("total(1, 2, 3)이 6을 출력한다", "total(1, 2, 3) prints 6", "1, 2, 3이 *nums 튜플 (1, 2, 3)으로 모인다. 지역 s는 0 → 1 → 3 → 6이 되고 return s가 6을 보낸다. print가 6을 한 줄에 쓴다. bump와 달리 전역 count는 건드리지 않는다.", "1, 2, and 3 pack into the *nums tuple (1, 2, 3). Local s goes 0 → 1 → 3 → 6, and return s sends 6. print writes 6 on one line. Unlike bump, this call does not touch global count.", { line: 16, name: ["ct"], out: ["p3"] }),
        step("lambda가 sorted의 key가 된다", "lambda becomes sorted’s key", "sorted는 리스트 [\"bb\", \"a\"]의 새 정렬본을 만든다. key=lambda s: len(s)는 각 원소 s마다 길이 정수를 계산하는 작은 함수다. 길이 1인 \"a\"가 길이 2인 \"bb\"보다 앞에 오므로 결과는 ['a', 'bb']다. 원본 리스트 식은 그대로 두고, print가 새 리스트를 출력한다.", "sorted builds a new ordered list from [\"bb\", \"a\"]. key=lambda s: len(s) is a small function that returns the length of each element s. Length-1 \"a\" comes before length-2 \"bb\", so the result is ['a', 'bb']. The original list expression is left alone; print writes the new list.", { line: 17, name: ["sk"], out: ["p4"] }),
        step("factorial(4)가 24를 출력한다", "factorial(4) prints 24", "호출이 4 → 3 → 2 → 1 → 0 순으로 들어가고, n == 0에서 1을 얻은 뒤 되돌아오며 1·1=1, 2·1=2, 3·2=6, 4·6=24를 곱한다. 그 24를 print가 한 줄에 쓴다. 기저 사례가 없으면 호출이 끝나지 않는다.", "Calls descend 4 → 3 → 2 → 1 → 0, get 1 at n == 0, then multiply on the way back: 1·1=1, 2·1=2, 3·2=6, 4·6=24. print writes that 24 on one line. Without the base case the calls would never finish.", { line: 18, name: ["cf"], out: ["p5"] }),
        step("최종 전역 count를 출력한다", "Print the final global count", "인자 없는 print(count)는 전역 count를 읽기만 한다. bump를 두 번 호출한 뒤라 값은 3이다. 지역 이름 step·nums·s·n은 각 호출이 끝나 이미 사라졌다. print가 3을 써서 터미널 마지막 줄이 된다.", "Bare print(count) only reads the global count. After two bump calls its value is 3. Locals such as step, nums, s, and n are already gone when each call returned. print writes 3 as the last terminal line.", { line: 19, name: ["cend"], out: ["p6"], lane: lane("count", "전역 값만 남는다.", "Only the global value remains.", [[cell("count", "3", "hot", "")]]) })
      ],
      terms: [
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        ["1"],
        ["1", "3"],
        ["1", "3", "6"],
        ["1", "3", "6", "['a', 'bb']"],
        ["1", "3", "6", "['a', 'bb']", "24"],
        ["1", "3", "6", "['a', 'bb']", "24", "3"]
      ]
    },
    lists: {
      lines: [
        [w("box"), w(" = "), w("[10, 20, 30]", "make")],
        [w("box", "b1"), w("["), w("1", "i1", "num"), w("] = "), w("15", "v15", "num")],
        [w("box.append", "ap", "fn"), w("("), w("40", "v40", "num"), w(")")],
        [w("box", "b2"), w(" += "), w("[50]", "ex")],
        [w("box.insert", "ins", "fn"), w("("), w("0, 5", "at"), w(")")],
        [w("box.remove", "rm", "fn"), w("("), w("15", "vrm", "num"), w(")")],
        [w("x", "xL"), w(" = "), w("box.pop()", "pop")],
        [w("other"), w(" = "), w("box.copy()", "cp")],
        [w("box.sort", "so", "fn"), w("("), w("reverse=True", "rev"), w(")")],
        [w("print", "p1", "fn"), w("("), w("box", "bx"), w(")")],
        [w("print", "p2", "fn"), w("("), w("other", "ot"), w(")")]
      ],
      steps: [
        step("box는 세 칸", "box has three cells", "[10, 20, 30]을 box에 넣는다. 번호는 0, 1, 2다.", "[10, 20, 30] is stored in box. The indexes are 0, 1, and 2.", { line: 0, name: ["make"], lane: lane("box", "0이 첫 칸이다.", "0 is the first cell.", [[cell("0", "10", "in", ""), cell("1", "20", "in", ""), cell("2", "30", "hot", "")]]) }),
        step("1번 칸을 15로 바꾼다", "Replace cell 1 with 15", "번호 1은 두 번째 칸이다. 20이 15가 되고 box는 [10, 15, 30]이다.", "Index 1 is the second cell. 20 becomes 15, and box is [10, 15, 30].", { line: 1, name: ["b1"], idx: ["i1"], out: ["v15"], lane: lane("box", "1번 칸만 바뀐다.", "Only cell 1 changes.", [[cell("0", "10", "in", ""), cell("1", "15", "hot", ""), cell("2", "30", "in", "")]]) }),
        step("40을 한 칸으로 붙인다", "Append 40 as one cell", "append는 40을 끝에 한 칸으로 더하고 None을 반환한다. box는 [10, 15, 30, 40]이다.", "append adds 40 as one cell at the end and returns None. box is [10, 15, 30, 40].", { line: 2, name: ["ap"], idx: ["v40"], lane: lane("box", "40이 마지막 칸이다.", "40 is the last cell.", [[cell("0", "10", "", ""), cell("1", "15", "", ""), cell("2", "30", "", ""), cell("3", "40", "hot", "")]]) }),
        step("+= 가 50을 푼다", "+= unpacks 50", "리스트의 += 는 extend와 같이 오른쪽 칸을 하나씩 붙인다. box는 [10, 15, 30, 40, 50]이다.", "On a list, += works like extend and appends each element on the right. box is [10, 15, 30, 40, 50].", { line: 3, name: ["b2"], idx: ["ex"], lane: lane("box", "50이 끝에 붙었다.", "50 was appended at the end.", [[cell("3", "40", "in", ""), cell("4", "50", "hot", "")]]) }),
        step("0번에 5를 끼운다", "Insert 5 at index 0", "insert(0, 5)는 첫 칸 앞에 5를 넣고 뒤를 민다. 반환은 None이다.", "insert(0, 5) places 5 in front of the first cell and shifts the rest. The return value is None.", { line: 4, name: ["ins"], idx: ["at"], lane: lane("box", "5가 새 0번이다.", "5 is the new cell 0.", [[cell("0", "5", "hot", ""), cell("1", "10", "in", "")]]) }),
        step("값 15를 지운다", "Delete the value 15", "remove(15)는 번호가 아니라 값이 15인 첫 칸을 지운다. 반환은 None이다.", "remove(15) deletes the first cell whose value is 15, not a chosen index. The return value is None.", { line: 5, name: ["rm"], idx: ["vrm"] }),
        step("pop이 마지막 50을 뺀다", "pop removes the last 50", "인자가 없는 pop()은 마지막 칸을 빼서 그 값을 반환한다. x는 50이고 box는 [5, 10, 30, 40]이다.", "pop() with no argument removes the last cell and returns that value. x is 50, and box is [5, 10, 30, 40].", { line: 6, name: ["pop"], out: ["xL"], lane: lane("x, box", "뺀 값은 x로 가고, box에서는 빠진다.", "The removed value goes to x and leaves box.", [[cell("x", "50", "hot", ""), cell("box", "[5, 10, 30, 40]", "in", "")]]) }),
        step("copy는 바깥만 새로 만든다", "copy builds a new outer list", "other는 box와 다른 리스트다. 지금 칸의 값은 같다. 이후 box를 정렬해도 other는 이 순서를 유지한다.", "other is a different list from box. The cell values match right now. Sorting box later leaves other in this order.", { line: 7, name: ["cp"], lane: lane("other", "사본은 [5, 10, 30, 40]이다.", "The copy is [5, 10, 30, 40].", [[cell("0", "5", "in", ""), cell("1", "10", "", ""), cell("2", "30", "", ""), cell("3", "40", "hot", "")]]) }),
        step("내림차순으로 정렬한다", "Sort descending", "sort(reverse=True)는 box를 그 자리에서 큰 수부터 정렬하고 None을 반환한다. box는 [40, 30, 10, 5]다.", "sort(reverse=True) sorts box in place from the largest number and returns None. box is [40, 30, 10, 5].", { line: 8, name: ["so"], idx: ["rev"], lane: lane("box", "큰 수부터 정렬됐다.", "The larger numbers come first.", [[cell("0", "40", "hot", ""), cell("1", "30", "in", ""), cell("2", "10", "", ""), cell("3", "5", "", "")]]) }),
        step("정렬된 box를 출력한다", "Print the sorted box", "print가 [40, 30, 10, 5]를 출력한다.", "print writes [40, 30, 10, 5].", { line: 9, name: ["bx"], out: ["p1"] }),
        step("사본은 정렬 전 순서", "The copy keeps the earlier order", "other는 정렬 전의 [5, 10, 30, 40]이다. print가 그 리스트를 출력한다.", "other is still [5, 10, 30, 40] from before the sort. print writes that list.", { line: 10, name: ["ot"], out: ["p2"] })
      ],
      terms: [
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        ["[40, 30, 10, 5]"],
        ["[40, 30, 10, 5]", "[5, 10, 30, 40]"]
      ]
    },
    tuples: {
      lines: [
        [w("one"), w(" = "), w("(10,)", "onev")],
        [w("plain"), w(" = "), w("(10)", "plainv", "num")],
        [w("print", null, "fn"), w("("), w("one", "o1"), w(")")],
        [w("print", null, "fn"), w("("), w("plain", "p1"), w(")")],
        [w("a"), w(", "), w("*b"), w(" = "), w("[1, 2, 3, 4]", "src")],
        [w("print", null, "fn"), w("("), w("a", "a1"), w(")")],
        [w("print", null, "fn"), w("("), w("b", "b1"), w(")")]
      ],
      steps: [
        step("쉼표가 있어야 튜플", "The comma makes the tuple", "(10,)는 값이 하나인 튜플이다. 쉼표가 튜플을 만든다.", "(10,) is a one-element tuple. The comma is what makes it a tuple.", { line: 0, name: ["onev"], lane: lane("one", "칸이 하나인 튜플이다.", "A tuple with one cell.", [[cell("0", "10", "hot", "")]]) }),
        step("괄호만 있으면 정수", "Parentheses alone are an integer", "(10)은 10을 괄호로 묶은 정수다. plain은 튜플이 아니다.", "(10) is the integer 10 wrapped in parentheses. plain is not a tuple.", { line: 1, name: ["plainv"], lane: lane("plain", "plain은 정수 10이다.", "plain is the integer 10.", [[cell("plain", "10", "hot", "")]]) }),
        step("(10,)를 출력한다", "Print (10,)", "print가 (10,)를 출력한다.", "print writes (10,).", { line: 2, name: ["o1"] }),
        step("10을 출력한다", "Print 10", "print가 정수 10을 출력한다.", "print writes the integer 10.", { line: 3, name: ["p1"] }),
        step("*b가 나머지를 모은다", "*b gathers the rest", "1은 a가 되고, 남은 2, 3, 4는 리스트 b가 된다.", "1 becomes a, and the remaining 2, 3, and 4 become the list b.", { line: 4, name: ["src"], lane: lane("[1, 2, 3, 4]", "*가 붙은 이름은 리스트다.", "The starred name is a list.", [[cell("0", "1", "hot", "→ a"), cell("1", "2", "in", "→ b"), cell("2", "3", "in", "→ b"), cell("3", "4", "in", "→ b")]]) }),
        step("a는 1", "a is 1", "print가 1을 출력한다.", "print writes 1.", { line: 5, name: ["a1"] }),
        step("b는 나머지 리스트", "b is the rest as a list", "print가 [2, 3, 4]를 출력한다.", "print writes [2, 3, 4].", { line: 6, name: ["b1"] })
      ],
      terms: [
        [],
        [],
        ["(10,)"],
        ["(10,)", "10"],
        ["(10,)", "10"],
        ["(10,)", "10", "1"],
        ["(10,)", "10", "1", "[2, 3, 4]"]
      ]
    },
    dicts: {
      lines: [
        [w("menu"), w(" = "), w("{\"Burger\": 5500}", "m0")],
        [w("menu", "m1"), w("["), w("\"Pizza\"", "pz", "str"), w("] = "), w("8500", "price", "num")],
        [w("print", null, "fn"), w("("), w("menu", "m2"), w("["), w("\"Burger\"", "bg", "str"), w("])")],
        [w("del ", null, "kw"), w("menu", "m3"), w("["), w("\"Burger\"", "bg2", "str"), w("]")],
        [w("print", null, "fn"), w("("), w("menu.get", "gt", "fn"), w("(\"Burger\", 0)", "miss"), w(")")],
        [w("blank"), w(" = "), w("dict.fromkeys", "fk", "fn"), w("([\"a\"], 0)", "keys")],
        [w("blank.clear()", "cl")],
        [w("print", null, "fn"), w("("), w("blank", "bl"), w(")")]
      ],
      steps: [
        step("Burger는 5500", "Burger is 5500", "키 Burger와 값 5500으로 menu를 만든다.", "menu is created with key Burger and value 5500.", { line: 0, name: ["m0"], lane: lane("menu", "위는 키, 아래는 값이다.", "The top is the key and the bottom is the value.", [[cell("Burger", "5500", "hot", "")]]) }),
        step("Pizza 키를 추가한다", "Add the Pizza key", "없는 키에 대입하면 그 키가 생긴다. menu는 Burger와 Pizza를 가진다.", "Assigning to a missing key creates it. menu now holds Burger and Pizza.", { line: 1, name: ["m1"], idx: ["pz"], out: ["price"], lane: lane("menu", "Pizza가 이번 대입으로 추가된다.", "Pizza is added by this assignment.", [[cell("Burger", "5500", "in", ""), cell("Pizza", "8500", "hot", "")]]) }),
        step("Burger의 값을 출력한다", "Print Burger's value", "대괄호 안은 키가 된다. print가 5500을 출력한다.", "The brackets hold a key. print writes 5500.", { line: 2, name: ["m2"], idx: ["bg"] }),
        step("Burger를 지운다", "Delete Burger", "del은 Burger 키와 그 값을 지운다. 지운 값은 반환되지 않는다.", "del removes the Burger key and its value. The removed value is not returned.", { line: 3, name: ["m3"], idx: ["bg2"], lane: lane("menu", "Pizza만 남는다.", "Only Pizza remains.", [[cell("Pizza", "8500", "hot", "")]]) }),
        step("없는 키는 0", "A missing key is 0", "Burger는 이미 없다. get(\"Burger\", 0)은 KeyError 대신 기본값 0을 반환한다. menu는 바뀌지 않는다.", "Burger is already gone. get(\"Burger\", 0) returns the default 0 instead of raising KeyError. menu is unchanged.", { line: 4, name: ["gt"], idx: ["miss"] }),
        step("fromkeys가 a를 0으로", "fromkeys sets a to 0", "dict.fromkeys([\"a\"], 0)은 키 a와 값 0인 새 딕셔너리를 만든다.", "dict.fromkeys([\"a\"], 0) builds a new dictionary with key a and value 0.", { line: 5, name: ["fk"], idx: ["keys"], lane: lane("blank", "묶음의 원소가 키가 된다.", "Each element of the iterable becomes a key.", [[cell("a", "0", "hot", "")]]) }),
        step("clear가 비운다", "clear empties it", "clear는 blank의 키를 모두 지우고 None을 반환한다.", "clear deletes every key in blank and returns None.", { line: 6, name: ["cl"], lane: lane("blank", "칸이 없다.", "There are no cells.", [[cell("blank", "{}", "hot", "")]]) }),
        step("빈 딕셔너리를 출력한다", "Print the empty dictionary", "print가 {}를 출력한다.", "print writes {}.", { line: 7, name: ["bl"] })
      ],
      terms: [
        [],
        [],
        ["5500"],
        ["5500"],
        ["5500", "0"],
        ["5500", "0"],
        ["5500", "0"],
        ["5500", "0", "{}"]
      ]
    },
    sets: {
      lines: [
        [w("s"), w(" = "), w("{1, 2, 2}", "lit")],
        [w("t"), w(" = "), w("{2, 3}", "t0")],
        [w("print", null, "fn"), w("("), w("1 in s", "inn"), w(")")],
        [w("print", null, "fn"), w("("), w("sorted", null, "fn"), w("("), w("s & t", "inter"), w("))")],
        [w("print", null, "fn"), w("("), w("sorted", null, "fn"), w("("), w("s | t", "union"), w("))")],
        [w("u"), w(" = "), w("s.copy()", "cp")],
        [w("u.add", "ad", "fn"), w("("), w("9", "nine", "num"), w(")")],
        [w("u.discard", "dc", "fn"), w("("), w("9", "nine2", "num"), w(")")],
        [w("print", null, "fn"), w("("), w("u == {1, 2}", "eq"), w(")")]
      ],
      steps: [
        step("중복된 2는 한 번", "The repeated 2 is kept once", "{1, 2, 2}는 집합 {1, 2}가 된다. 빈 집합은 set()이고, {}는 빈 딕셔너리다.", "{1, 2, 2} becomes the set {1, 2}. An empty set is set(), and {} is an empty dictionary.", { line: 0, name: ["lit"], lane: lane("s", "같은 값은 한 칸만 남는다.", "An equal value is kept in only one cell.", [[cell("s", "1", "in", ""), cell("s", "2", "hot", "")]]) }),
        step("t는 {2, 3}", "t is {2, 3}", "비교에 쓸 집합 t를 만든다.", "t is created for the comparisons that follow.", { line: 1, name: ["t0"] }),
        step("1은 s에 있다", "1 is in s", "in은 원소가 있는지를 본다. print가 True를 출력한다.", "in asks whether the element is present. print writes True.", { line: 2, idx: ["inn"] }),
        step("교집합은 2", "The intersection is 2", "s & t는 양쪽에 있는 원소만 모은 새 집합이다. sorted로 보이면 [2]다. s와 t는 그대로다.", "s & t is a new set of the elements on both sides. Shown with sorted, it is [2]. s and t stay as they were.", { line: 3, idx: ["inter"] }),
        step("합집합은 1, 2, 3", "The union is 1, 2, 3", "s | t는 어느 한쪽에라도 있는 원소의 새 집합이다. 출력은 [1, 2, 3]이다.", "s | t is a new set of the elements on either side. The output is [1, 2, 3].", { line: 4, idx: ["union"] }),
        step("u는 s의 사본", "u is a copy of s", "copy는 새 집합을 반환한다. u와 s는 다른 객체다.", "copy returns a new set. u and s are different objects.", { line: 5, name: ["cp"] }),
        step("9를 더한다", "Add 9", "add(9)는 u에만 9를 넣는다. s는 {1, 2} 그대로다.", "add(9) inserts 9 into u only. s remains {1, 2}.", { line: 6, name: ["ad"], idx: ["nine"], lane: lane("u", "9는 u에만 있다.", "9 is only in u.", [[cell("u", "1", "in", ""), cell("u", "2", "in", ""), cell("u", "9", "hot", "")]]) }),
        step("없는 9가 아니므로 지운다", "9 is present, so it is removed", "discard(9)는 9를 지운다. 없었더라도 오류는 나지 않는다. u는 다시 {1, 2}다.", "discard(9) removes 9. A missing element would not raise an error. u is {1, 2} again.", { line: 7, name: ["dc"], idx: ["nine2"] }),
        step("u와 {1, 2}는 같다", "u equals {1, 2}", "== 는 같은 원소를 가졌는지 본다. print가 True를 출력한다.", "== asks whether the elements are the same. print writes True.", { line: 8, idx: ["eq"] })
      ],
      terms: [
        [],
        [],
        ["True"],
        ["True", "[2]"],
        ["True", "[2]", "[1, 2, 3]"],
        ["True", "[2]", "[1, 2, 3]"],
        ["True", "[2]", "[1, 2, 3]"],
        ["True", "[2]", "[1, 2, 3]"],
        ["True", "[2]", "[1, 2, 3]", "True"]
      ]
    },
    packages: {
      lines: [
        [w("import ", null, "kw"), w("math", "m0")],
        [w("print", "p0", "fn"), w("("), w("math.sqrt", "ms", "fn"), w("("), w("9", "n9", "num"), w("))")],
        [w("import ", null, "kw"), w("math", "m1"), w(" as ", null, "kw"), w("m", "al")],
        [w("print", "p1", "fn"), w("("), w("m.exp", "me", "fn"), w("("), w("0", "z0", "num"), w("))")],
        [w("from ", null, "kw"), w("math", "m2"), w(" import ", null, "kw"), w("factorial, sqrt", "names")],
        [w("print", "p2", "fn"), w("("), w("factorial", "fc", "fn"), w("("), w("5", "n5", "num"), w("))")],
        [w("print", "p3", "fn"), w("("), w("sqrt", "sq", "fn"), w("("), w("9", "n92", "num"), w("))")],
        [w("# from math import *   # 비권장", "bad", "cmt")],
        [w("print", "p4", "fn"), w("("), w("\"ok\"", "ok", "str"), w(")")]
      ],
      steps: [
        step("표준 모듈 math를 불러온다", "Import standard module math", "중간에서 쓰던 형태다. import는 설치 없이 표준 math를 이 프로그램에 연결한다. 아직 출력은 없다.", "The midterm form. import binds standard math with no install. No output yet.", { line: 0, name: ["m0"] }),
        step("접두사 math.sqrt로 호출한다", "Call with prefix math.sqrt", "모듈 이름 뒤 점으로 함수를 고른다. sqrt(9)는 3.0이고 print가 쓴다.", "Select the function with a dot after the module name. sqrt(9) is 3.0 and print writes it.", { line: 1, name: ["ms"], idx: ["n9"], out: ["p0"] }),
        step("별칭 m으로 다시 붙인다", "Bind alias m", "import math as m은 같은 모듈을 짧은 이름 m에 연결한다. 이후 접두사는 m이다.", "import math as m binds the same module to the short name m. Later prefixes use m.", { line: 2, name: ["m1", "al"] }),
        step("m.exp(0)을 출력한다", "Print m.exp(0)", "별칭으로 exp를 고른다. exp(0)은 1.0이다. math.가 아니라 m.인 점이 이 줄의 요지다.", "Select exp through the alias. exp(0) is 1.0. The point of this line is m., not math.", { line: 3, name: ["me"], idx: ["z0"], out: ["p1"] }),
        step("필요한 이름만 from으로 가져온다", "Bring needed names with from", "권장 형태다. factorial과 sqrt만 현재 범위로 온다. 모듈 접두사 math는 생기지 않는다.", "The recommended form. Only factorial and sqrt enter this scope. The prefix name math is not bound.", { line: 4, name: ["m2"], idx: ["names"] }),
        step("접두사 없이 factorial(5)", "factorial(5) with no prefix", "from으로 가져온 이름은 바로 호출한다. 5!는 120이다.", "Names brought by from are called bare. 5! is 120.", { line: 5, name: ["fc"], idx: ["n5"], out: ["p2"] }),
        step("접두사 없이 sqrt(9)", "sqrt(9) with no prefix", "같은 from 줄에서 가져온 sqrt도 접두사 없이 3.0을 만든다.", "sqrt from the same from line also runs bare and yields 3.0.", { line: 6, name: ["sq"], idx: ["n92"], out: ["p3"] }),
        step("import * 는 주석으로만 둔다", "Leave import * as a comment", "와일드카드는 동작하지만 수업에서 비권장(wrong)이다. 실행하지 않고 표시만 한다.", "A wildcard would run but the lecture marks it not recommended (wrong). It stays as a comment.", { line: 7, idx: ["bad"] }),
        step("흐름이 끝났음을 출력한다", "Print that the flow is done", "import · as · from 권장까지 한 프로그램으로 이은 끝이다. print가 ok를 쓴다.", "One program tied import, as, and recommended from. print writes ok.", { line: 8, name: ["ok"], out: ["p4"] })
      ],
      terms: [
        [],
        ["3.0"],
        ["3.0"],
        ["3.0", "1.0"],
        ["3.0", "1.0"],
        ["3.0", "1.0", "120"],
        ["3.0", "1.0", "120", "3.0"],
        ["3.0", "1.0", "120", "3.0"],
        ["3.0", "1.0", "120", "3.0", "ok"]
      ]
    },

    exceptions: {
      lines: [
        [w("def ", null, "kw"), w("safe_div", "fn"), w("("), w("a, b", "ab"), w("):")],
        [w("    try:", "tr", "kw")],
        [w("        return ", null, "kw"), w("a / b", "div")],
        [w("    except ", null, "kw"), w("ZeroDivisionError", "zd"), w(":")],
        [w("        return ", null, "kw"), w("\"zero\"", "zmsg", "str")],
        [w("print", "p1", "fn"), w("("), w("safe_div(10, 2)", "ok"), w(")")],
        [w("print", "p2", "fn"), w("("), w("safe_div(10, 0)", "bad"), w(")")],
        [w("try:", "tr2", "kw")],
        [w("    n", "n0"), w(" = "), w("int(\"3\")", "iv")],
        [w("except ", null, "kw"), w("ValueError", "ve"), w(":")],
        [w("    print", "pe", "fn"), w("("), w("\"bad\"", "bmsg", "str"), w(")")],
        [w("else:", "el", "kw")],
        [w("    print", "pok", "fn"), w("("), w("n", "n1"), w(")")],
        [w("finally:", "fi", "kw")],
        [w("    print", "pd", "fn"), w("("), w("\"done\"", "dmsg", "str"), w(")")]
      ],
      steps: [
        step("safe_div를 정의만 한다", "Only define safe_div", "def는 함수 객체를 이름에 붙일 뿐이다. try·except 본문은 아직 실행되지 않는다. 나중에 a/b가 위험한 구간이 된다.", "def only binds the function. The try/except body does not run yet. Later a/b is the risky part.", { line: 0, name: ["fn"], idx: ["ab"] }),
        step("try 안에 나눗셈을 둔다", "Put division in try", "호출될 때 return a/b를 시도한다. b가 0이면 ZeroDivisionError가 나고, 아니면 몫이 반환된다. 정의 단계라 출력은 없다.", "On a call, return a/b is attempted. If b is 0, ZeroDivisionError arises; otherwise the quotient returns. No output at define time.", { line: 1, name: ["tr"], idx: ["div"] }),
        step("ZeroDivisionError만 잡는다", "Catch only ZeroDivisionError", "except ZeroDivisionError는 0으로 나눌 때만 들어온다. 그때 \"zero\" 문자열을 돌려준다. 다른 예외는 여기서 안 잡힌다.", "except ZeroDivisionError runs only for division by zero and returns the string \"zero\". Other exceptions are not caught here.", { line: 3, name: ["zd"], idx: ["zmsg"] }),
        step("safe_div(10, 2) → 5.0", "safe_div(10, 2) → 5.0", "b가 2라서 예외 없이 10/2가 5.0이 된다. print가 5.0을 쓴다.", "b is 2, so 10/2 yields 5.0 with no exception. print writes 5.0.", { line: 5, name: ["ok"], out: ["p1"] }),
        step("safe_div(10, 0) → zero", "safe_div(10, 0) → zero", "b가 0이라 try에서 예외가 나고 except가 \"zero\"를 반환한다. 프로그램은 죽지 않고 print가 zero를 쓴다.", "b is 0, so try raises and except returns \"zero\". The program continues; print writes zero.", { line: 6, name: ["bad"], out: ["p2"] }),
        step("int(\"3\")을 try한다", "Try int(\"3\")", "변환이 성공하면 n에 3이 들어간다. 실패하면 ValueError 쪽으로 간다. 이 입력은 성공 경로다.", "On success n becomes 3; on failure ValueError runs. This input takes the success path.", { line: 7, name: ["tr2"], idx: ["iv"], out: ["n0"] }),
        step("ValueError 대비 줄", "ValueError handler line", "잘못된 문자열이면 여기로 온다. 지금 예에서는 성공이라 이 print는 실행되지 않는다.", "A bad string would land here. In this example success skips this print.", { line: 9, name: ["ve"], out: ["pe"] }),
        step("else: 예외 없을 때만", "else: only when no exception", "try가 예외 없이 끝나면 else가 돈다. print(n)이 3을 쓴다. except로 갔다면 else는 건너뛴다.", "else runs when try finished with no exception. print(n) writes 3. After except, else is skipped.", { line: 11, name: ["el"], idx: ["n1"], out: ["pok"] }),
        step("finally는 항상", "finally always runs", "성공·실패와 관계없이 finally가 마지막에 돈다. print가 done을 써서 정리를 표시한다.", "finally runs last whether success or failure. print writes done to mark cleanup.", { line: 13, name: ["fi"], idx: ["dmsg"], out: ["pd"] })
      ],
      terms: [
        [],
        [],
        [],
        ["5.0"],
        ["5.0", "zero"],
        ["5.0", "zero"],
        ["5.0", "zero"],
        ["5.0", "zero", "3"],
        ["5.0", "zero", "3", "done"]
      ]
    },
    files: {
      lines: [
        [w("with ", null, "kw"), w("open", "op1", "fn"), w("("), w("\"nums.txt\"", "p1", "str"), w(", "), w("\"w\"", "m1", "str"), w(", encoding=", "enc1"), w("\"utf-8\"", "e1", "str"), w(") as ", null, "kw"), w("f", "f1"), w(":")],
        [w("    f.write", "wr", "fn"), w("("), w("\"10 20\\n\"", "t1", "str"), w(")")],
        [w("    f.write", "wr2", "fn"), w("("), w("\"30\\n\"", "t2", "str"), w(")")],
        [w("with ", null, "kw"), w("open", "op2", "fn"), w("("), w("\"nums.txt\"", "p2", "str"), w(", "), w("\"r\"", "m2", "str"), w(", encoding=", "enc2"), w("\"utf-8\"", "e2", "str"), w(") as ", null, "kw"), w("f", "f2"), w(":")],
        [w("    raw", "r0"), w(" = "), w("f.read()", "rd")],
        [w("    print", "pr", "fn"), w("("), w("repr(raw)", "rp"), w(")")],
        [w("    f.seek", "sk", "fn"), w("("), w("0", "z", "num"), w(")")],
        [w("    line", "ln"), w(" = "), w("f.readline()", "rl")],
        [w("    nums", "ns"), w(" = "), w("[int(x) for x in line.split()]", "sp")],
        [w("    print", "p2", "fn"), w("("), w("nums", "n1"), w(")")],
        [w("    print", "p3", "fn"), w("("), w("f.readline().strip()", "rl2"), w(")")]
      ],
      steps: [
        step("with open으로 쓰기 연다", "Open for writing with with", "with open(...) as f: 는 블록에 들어갈 때 파일을 연다. mode \"w\"는 새로 쓴다. encoding=\"utf-8\"을 명시한다. 블록을 정상·예외로 나가면 자동으로 close된다. 수동 f.close()보다 안전하다.", "with open(...) as f: opens on enter. Mode \"w\" writes (creates/truncates). encoding=\"utf-8\" is explicit. Leaving the block—normal or by exception—auto-closes. Safer than a manual f.close().", { line: 0, name: ["op1", "f1"], idx: ["p1", "m1"] }),
        step("write로 첫 줄을 쓴다", "write the first line", "들여쓴 줄은 with 블록 안이다. \"10 20\\n\"을 파일에 쓴다. 아직 블록 안이므로 파일이 열려 있다.", "Indented lines are inside the with block. Write \"10 20\\n\". The file stays open while we are in the block.", { line: 1, name: ["wr"], idx: ["t1"] }),
        step("두 번째 줄도 쓴다", "Write a second line", "\"30\\n\"을 이어 붙인다. 이 블록이 끝나면 with가 파일을 닫는다. 다음에 다시 열려면 새 with가 필요하다.", "Append \"30\\n\". When this block ends, with closes the file. A new with is needed to open again.", { line: 2, name: ["wr2"], idx: ["t2"] }),
        step("with open으로 읽기 연다", "Open for reading with with", "같은 경로를 mode \"r\"로 다시 연다. 읽기 전용 with다. 쓰기 with와 읽기 with를 나누면 실수로 덮어쓰는 일을 줄인다.", "Reopen the same path with mode \"r\". Separate write/read with blocks reduce accidental overwrite.", { line: 3, name: ["op2", "f2"], idx: ["p2", "m2"] }),
        step("read()로 한 덩어리", "read() as one chunk", "f.read()는 남은 내용 전체를 문자열로 가져온다. raw는 \"10 20\\n30\\n\"이다. with 안이므로 f는 아직 열려 있다.", "f.read() returns the rest as one string. raw is \"10 20\\n30\\n\". Still inside with, so f is open.", { line: 4, name: ["r0"], idx: ["rd"] }),
        step("repr로 개행을 보이게", "Show newlines with repr", "print(repr(raw))는 따옴표와 \\n을 드러낸다. 파일이 어떻게 저장됐는지 확인하는 줄이다.", "print(repr(raw)) shows quotes and \\n—useful to verify what was stored.", { line: 5, name: ["rp"], out: ["pr"] }),
        step("seek(0)으로 처음으로", "seek(0) back to the start", "한 번 read하면 커서가 끝에 있다. 줄 단위로 다시 읽으려면 seek(0)이 필요하다. with 블록을 새로 열면 커서는 처음부터지만, 같은 블록 안에서는 seek가 필요하다.", "After read the cursor is at the end. seek(0) before line reads. A brand-new with starts at the beginning; inside the same with you need seek.", { line: 6, name: ["sk"], idx: ["z"] }),
        step("readline() 한 줄", "readline() one line", "첫 줄 \"10 20\\n\"만 읽어 line에 담는다. \\n이 포함될 수 있다.", "Only the first line \"10 20\\n\" goes into line; \\n may remain.", { line: 7, name: ["ln"], idx: ["rl"] }),
        step("split 후 int로 바꾼다", "split then int", "line.split()은 ['10','20']이고 각 칸을 int로 바꿔 nums=[10, 20]이 된다. 파일에서 숫자 읽기의 전형이다.", "line.split() is ['10','20']; map int → nums=[10, 20]. Typical numeric file read.", { line: 8, name: ["ns"], idx: ["sp"] }),
        step("nums를 출력한다", "Print nums", "print가 [10, 20]을 쓴다.", "print writes [10, 20].", { line: 9, name: ["n1"], out: ["p2"] }),
        step("다음 줄 strip · with 종료", "Next line strip · with ends", "readline()으로 \"30\\n\"을 읽고 strip으로 개행을 빼 30만 출력한다. 이 블록이 끝나면 with가 자동 close한다 — 예외가 나도 닫힌다.", "readline() gets \"30\\n\"; strip drops the newline so 30 prints. When the block ends, with auto-closes—even if an exception occurred.", { line: 10, name: ["rl2"], out: ["p3"] })
      ],
      terms: [
        [],
        [],
        [],
        [],
        [],
        ["'10 20\\n30\\n'"],
        ["'10 20\\n30\\n'"],
        ["'10 20\\n30\\n'"],
        ["'10 20\\n30\\n'"],
        ["'10 20\\n30\\n'", "[10, 20]"],
        ["'10 20\\n30\\n'", "[10, 20]", "30"]
      ]
    },
    classes: {
      lines: [
        [w("class ", null, "kw"), w("Counter", "cn"), w(":")],
        [w("    count", "ca"), w(" = "), w("0", "cz", "num")],
        [w("    def ", null, "kw"), w("__init__", "ini"), w("("), w("self, name", "sp"), w("):")],
        [w("        self.name", "sn"), w(" = "), w("name", "nm")],
        [w("        Counter.count", "cc"), w(" += "), w("1", "one", "num")],
        [w("    def ", null, "kw"), w("hello", "hh"), w("("), w("self", "sf"), w("):")],
        [w("        return ", null, "kw"), w("self.name", "rn")],
        [w("class ", null, "kw"), w("Robot", "rb"), w("("), w("Counter", "par"), w("):")],
        [w("    def ", null, "kw"), w("hello", "ho"), w("("), w("self", "sf2"), w("):")],
        [w("        return ", null, "kw"), w("\"R-\" + super().hello()", "ov")],
        [w("a", "a0"), w(" = "), w("Counter(\"Ada\")", "mk1")],
        [w("b", "b0"), w(" = "), w("Robot(\"Bee\")", "mk2")],
        [w("print", "p1", "fn"), w("("), w("a.hello()", "ha"), w(", "), w("b.hello()", "hb"), w(")")],
        [w("print", "p2", "fn"), w("("), w("Counter.count", "ct"), w(")")],
        [w("print", "p3", "fn"), w("("), w("a.name", "an"), w(", "), w("b.name", "bn"), w(")")]
      ],
      steps: [
        step("Counter 설계도를 연다", "Open Counter blueprint", "class는 객체를 만들 설계도다. 본문의 속성과 메서드는 아직 객체에 붙지 않았다.", "class is a blueprint. Attributes and methods are not on an object yet.", { line: 0, name: ["cn"] }),
        step("클래스 속성 count=0", "Class attribute count=0", "Counter.count는 모든 인스턴스가 공유한다. self.count가 아니라 클래스 이름으로 둔다.", "Counter.count is shared by all instances. Use the class name, not only self.count.", { line: 1, name: ["ca"], idx: ["cz"] }),
        step("__init__이 self에 name을 단다", "__init__ sets self.name", "객체가 만들어질 때 자동 호출된다. self는 그 객체다. name은 인스턴스마다 다르다.", "Runs automatically on create. self is that object. name is per instance.", { line: 2, name: ["ini"], idx: ["sp", "sn", "nm"] }),
        step("만들 때마다 count += 1", "Bump count on each create", "Counter.count += 1은 공유 카운터를 올린다. 인스턴스 속성이 아니라 클래스 속성이다.", "Counter.count += 1 raises the shared counter—class attribute, not a per-object field alone.", { line: 4, name: ["cc"], idx: ["one"] }),
        step("인스턴스 메서드 hello", "Instance method hello", "self.name을 읽어 반환한다. 호출은 객체.hello()이고 self는 자동이다.", "Returns self.name. Call obj.hello(); self is filled in.", { line: 5, name: ["hh"], idx: ["sf", "rn"] }),
        step("Robot이 Counter를 상속", "Robot inherits Counter", "class Robot(Counter)는 부모의 __init__·count·hello를 물려받는다. 아래서 hello만 덮어쓴다.", "class Robot(Counter) inherits __init__, count, and hello; hello is overridden below.", { line: 7, name: ["rb"], idx: ["par"] }),
        step("hello를 오버라이드 + super", "Override hello + super", "super().hello()로 부모 문자열을 받은 뒤 \"R-\"를 붙인다. 같은 이름·형태로 덮어쓰기(오버라이드)다.", "super().hello() gets the parent string, then \"R-\" is prefixed. Same name/shape → override.", { line: 8, name: ["ho"], idx: ["ov"] }),
        step("Counter(\"Ada\") 생성", "Build Counter(\"Ada\")", "__init__이 name=\"Ada\"를 넣고 count가 0→1이 된다. a는 그 객체다.", "__init__ stores name=\"Ada\" and count goes 0→1. a is that object.", { line: 10, name: ["a0"], idx: ["mk1"], lane: lane("a", "인스턴스 속성 name만 따로다.", "Only instance field name is separate.", [[cell("a.name", "Ada", "hot", ""), cell("Counter.count", "1", "in", "")]]) }),
        step("Robot(\"Bee\") 생성", "Build Robot(\"Bee\")", "부모 __init__이 그대로 쓰여 name=\"Bee\", count는 2가 된다. b는 Robot 객체다.", "Parent __init__ runs: name=\"Bee\", count becomes 2. b is a Robot.", { line: 11, name: ["b0"], idx: ["mk2"], lane: lane("b", "상속으로 count도 같이 오른다.", "Inherited create bumps the shared count too.", [[cell("b.name", "Bee", "hot", ""), cell("Counter.count", "2", "in", "")]]) }),
        step("hello 다형성", "hello polymorphism", "a.hello()는 Ada, b.hello()는 R-Bee다. 같은 메서드 이름, 객체마다 다른 행동이다.", "a.hello() is Ada; b.hello() is R-Bee. Same method name, different behavior per object.", { line: 12, name: ["ha", "hb"], out: ["p1"] }),
        step("공유 count는 2", "Shared count is 2", "객체를 두 번 만들어 Counter.count는 2다. print가 2를 쓴다.", "Two creates leave Counter.count at 2. print writes 2.", { line: 13, name: ["ct"], out: ["p2"] }),
        step("인스턴스 name을 출력", "Print instance names", "a.name과 b.name은 각자 칸이다. Ada Bee가 출력된다.", "a.name and b.name are separate fields. Ada Bee prints.", { line: 14, name: ["an", "bn"], out: ["p3"] })
      ],
      terms: [
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        ["Ada R-Bee"],
        ["Ada R-Bee", "2"],
        ["Ada R-Bee", "2", "Ada Bee"]
      ]
    },

    copy: {
      lines: [
        [w("a"), w(" = "), w("[[1], 2]", "a0")],
        [w("b"), w(" = "), w("a", "a1")],
        [w("c"), w(" = "), w("a.copy()", "cp")],
        [w("b.append", "ap", "fn"), w("("), w("3", "three", "num"), w(")")],
        [w("c", "c0"), w("["), w("0", "i0", "num"), w("]["), w("0", "i00", "num"), w("] = "), w("9", "nine", "num")],
        [w("import ", null, "kw"), w("copy", "mod")],
        [w("d"), w(" = "), w("copy.deepcopy", "dp", "fn"), w("("), w("a", "a2"), w(")")],
        [w("d", "d0"), w("[0][0] = "), w("0", "zero", "num")],
        [w("print", null, "fn"), w("("), w("a is b", "isb"), w(")")],
        [w("print", null, "fn"), w("("), w("a", "aprt"), w(")")],
        [w("print", null, "fn"), w("("), w("c", "cprt"), w(")")],
        [w("print", null, "fn"), w("("), w("d", "dprt"), w(")")]
      ],
      steps: [
        step("a는 [[1], 2]", "a is [[1], 2]", "바깥 리스트 안에 리스트 [1]과 수 2가 있다.", "The outer list holds the list [1] and the number 2.", { line: 0, name: ["a0"], lane: lane("a", "0번 칸이 리스트 [1]이다.", "Cell 0 is the list [1].", [[cell("0", "[1]", "hot", ""), cell("1", "2", "in", "")]]) }),
        step("b는 a와 같은 객체", "b is the same object as a", "대입은 리스트를 복사하지 않는다. b와 a는 같은 리스트를 가리킨다.", "Assignment does not copy the list. b and a refer to the same list.", { line: 1, name: ["a1"], lane: lane("a, b", "두 이름이 한 리스트를 가리킨다.", "Two names refer to one list.", [[cell("a", "[[1], 2]", "hot", ""), cell("b", "같은 객체", "in", "")]]) }),
        step("c는 바깥만 새 리스트", "c is a new outer list", "copy는 바깥 리스트만 새로 만든다. 0번 칸의 [1]은 a와 c가 함께 가리킨다.", "copy builds only a new outer list. Cell 0, [1], is still referred to by both a and c.", { line: 2, name: ["cp"], lane: lane("c", "바깥은 새 리스트, 안쪽 [1]은 공유다.", "The outer list is new. The inner [1] is shared.", [[cell("0", "[1] 공유", "hot", ""), cell("1", "2", "in", "")]]) }),
        step("append는 a와 b에만 보인다", "append is visible through a and b", "b.append(3)은 a와 b가 가리키는 그 리스트에 3을 붙인다. c의 바깥 칸 수는 그대로다. a는 [[1], 2, 3]이다.", "b.append(3) adds 3 to the list that a and b refer to. The number of outer cells in c stays the same. a is [[1], 2, 3].", { line: 3, name: ["ap"], idx: ["three"], lane: lane("a", "3은 a의 바깥에만 붙었다.", "3 was appended only on a's outer list.", [[cell("0", "[1]", "in", ""), cell("1", "2", "in", ""), cell("2", "3", "hot", "")]]) }),
        step("안쪽 리스트는 공유된다", "The inner list is shared", "c[0][0] = 9는 공유된 [1]의 0번을 9로 바꾼다. a의 0번도 [9]가 된다. a는 [[9], 2, 3]이고 c는 [[9], 2]다.", "c[0][0] = 9 changes cell 0 of the shared [1] to 9. Cell 0 of a becomes [9] too. a is [[9], 2, 3] and c is [[9], 2].", { line: 4, name: ["c0"], idx: ["i0", "i00"], out: ["nine"], lane: lane("안쪽", "a[0]과 c[0]은 같은 리스트다.", "a[0] and c[0] are the same list.", [[cell("a[0]", "[9]", "hot", ""), cell("c[0]", "[9]", "in", "")]]) }),
        step("copy 모듈을 불러온다", "Load the copy module", "깊은 복사 함수 deepcopy는 copy 모듈에 있다.", "The deep-copy function deepcopy lives in the copy module.", { line: 5, name: ["mod"] }),
        step("안쪽까지 새로 만든다", "The inside is built anew", "deepcopy는 바깥과 안쪽 리스트를 모두 새로 만든다. d는 [[9], 2, 3]이고 a[0]과 d[0]은 다른 리스트다.", "deepcopy builds both the outer list and the inner list anew. d is [[9], 2, 3], and a[0] and d[0] are different lists.", { line: 6, name: ["dp", "a2"] }),
        step("d만 0으로 바뀐다", "Only d becomes 0", "d[0][0] = 0은 d의 안쪽 리스트만 고친다. a는 [[9], 2, 3]으로 남는다.", "d[0][0] = 0 edits only the inner list of d. a remains [[9], 2, 3].", { line: 7, name: ["d0"], idx: ["zero"], lane: lane("d", "d의 안쪽은 a와 다른 리스트다.", "The inside of d is a different list from a.", [[cell("d[0]", "[0]", "hot", ""), cell("a[0]", "[9]", "in", "")]]) }),
        step("a is b는 True", "a is b is True", "a와 b는 같은 객체이므로 True가 출력된다.", "a and b are the same object, so True is printed.", { line: 8, idx: ["isb"] }),
        step("a를 출력한다", "Print a", "a는 [[9], 2, 3]이다. 안쪽 9는 c와 공유된 수정이고, 3은 b를 통한 append다.", "a is [[9], 2, 3]. The inner 9 is the edit shared with c, and 3 is the append made through b.", { line: 9, name: ["aprt"] }),
        step("c를 출력한다", "Print c", "c는 [[9], 2]다. append한 3은 c의 바깥에 없다.", "c is [[9], 2]. The appended 3 is not on c's outer list.", { line: 10, name: ["cprt"] }),
        step("d를 출력한다", "Print d", "d는 [[0], 2, 3]이다. 0으로 바꾼 것은 d의 안쪽뿐이다.", "d is [[0], 2, 3]. The change to 0 is only inside d.", { line: 11, name: ["dprt"] })
      ],
      terms: [
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        ["True"],
        ["True", "[[9], 2, 3]"],
        ["True", "[[9], 2, 3]", "[[9], 2]"],
        ["True", "[[9], 2, 3]", "[[9], 2]", "[[0], 2, 3]"]
      ]
    }
  };

  var titles = {
    io: ["통합 코드", "Combined code"],
    values: ["통합 코드", "Combined code"],
    convert: ["통합 코드", "Combined code"],
    ops: ["통합 코드", "Combined code"],
    cond: ["통합 코드", "Combined code"],
    modules: ["통합 코드", "Combined code"],
    loops: ["통합 코드", "Combined code"],
    indexing: ["통합 코드", "Combined code"],
    strings: ["통합 코드", "Combined code"],
    funcs: ["통합 코드", "Combined code"],
    packages: ["통합 코드", "Combined code"],
    exceptions: ["통합 코드", "Combined code"],
    files: ["통합 코드", "Combined code"],
    classes: ["통합 코드", "Combined code"],
    lists: ["통합 코드", "Combined code"],
    tuples: ["통합 코드", "Combined code"],
    dicts: ["통합 코드", "Combined code"],
    sets: ["통합 코드", "Combined code"],
    copy: ["통합 코드", "Combined code"]
  };

  function lang() {
    return document.documentElement.lang === "en" ? "en" : "ko";
  }

  function textOf(item, koKey, enKey) {
    return lang() === "en" ? item[enKey] : item[koKey];
  }

  function paint(root, walk, index) {
    var item = walk.steps[index];
    Array.prototype.forEach.call(root.querySelectorAll(".hl"), function (mark) {
      mark.classList.remove("is-name", "is-idx", "is-out");
    });
    Array.prototype.forEach.call(root.querySelectorAll(".line"), function (line) {
      line.classList.remove("is-line");
    });
    function markIds(ids, cls) {
      (ids || []).forEach(function (id) {
        var node = root.querySelector('.hl[data-id="' + id + '"]');
        if (node) node.classList.add(cls);
      });
    }
    markIds(item.name, "is-name");
    markIds(item.idx, "is-idx");
    markIds(item.out, "is-out");
    if (typeof item.line === "number") {
      var line = root.querySelector('.line[data-line="' + item.line + '"]');
      if (line) line.classList.add("is-line");
    }
    var laneBox = root.querySelector(".lane-box");
    laneBox.innerHTML = "";
    if (item.lane) {
      var box = document.createElement("div");
      box.className = "lane";
      var name = document.createElement("p");
      name.className = "lane-name";
      name.textContent = item.lane.name;
      box.appendChild(name);
      var key = document.createElement("p");
      key.className = "lane-key";
      var numeric = item.lane.rows.some(function (row) {
        return row.some(function (piece) {
          return /^-?\d+$/.test(piece.i);
        });
      });
      var hasTo = item.lane.rows.some(function (row) {
        return row.some(function (piece) {
          return piece.to;
        });
      });
      if (lang() === "en") {
        key.textContent = numeric
          ? (hasTo ? "Top number: index, starting at 0. Middle: the value in that cell. Bottom: where that value goes." : "Top number: index, starting at 0. Bottom: the value in that cell.")
          : "Top: the key. Bottom: that key's value.";
      } else {
        key.textContent = numeric
          ? (hasTo ? "위 숫자: 칸 번호. 0이 첫 칸이다. 가운데: 그 칸의 값. 아래: 그 값이 들어가는 곳." : "위 숫자: 칸 번호. 0이 첫 칸이다. 아래: 그 칸의 값.")
          : "위: 키. 아래: 그 키의 값.";
      }
      box.appendChild(key);
      item.lane.rows.forEach(function (row) {
        var rowEl = document.createElement("div");
        rowEl.className = "lane-row";
        row.forEach(function (piece) {
          var cellEl = document.createElement("div");
          cellEl.className = "cell" + (piece.shade ? " is-" + piece.shade : "");
          var indexEl = document.createElement("span");
          indexEl.className = "cell-i";
          indexEl.textContent = piece.i;
          var valueEl = document.createElement("span");
          valueEl.className = "cell-v";
          valueEl.textContent = piece.v;
          cellEl.appendChild(indexEl);
          cellEl.appendChild(valueEl);
          if (piece.to) {
            var toEl = document.createElement("span");
            toEl.className = "cell-to";
            toEl.textContent = piece.to;
            cellEl.appendChild(toEl);
          }
          rowEl.appendChild(cellEl);
        });
        box.appendChild(rowEl);
      });
      laneBox.appendChild(box);
    }
    root.querySelector(".step-title").textContent = textOf(item, "titleKo", "titleEn");
    root.querySelector(".step-note").textContent = textOf(item, "ko", "en");
    root.querySelector(".walk-count").textContent = (index + 1) + " / " + walk.steps.length;
    root.querySelector(".prev").disabled = index === 0;
    root.querySelector(".next").disabled = index === walk.steps.length - 1;
    var termBody = root.querySelector(".walk-term-body");
    termBody.textContent = "";
    var rows = (walk.terms && walk.terms[index]) || [];
    if (!rows.length) {
      var empty = document.createElement("p");
      empty.className = "term-empty";
      empty.textContent = lang() === "en" ? "no output" : "출력 없음";
      termBody.appendChild(empty);
    } else {
      rows.forEach(function (row) {
        var line = document.createElement("div");
        var text = row;
        var kind = "out";
        if (row.charAt(0) === ">") {
          kind = "in";
          text = row.slice(1);
        } else if (row.charAt(0) === "=") {
          kind = "echo";
          text = row.slice(1);
        }
        line.className = "term-line term-" + kind;
        line.textContent = text;
        termBody.appendChild(line);
      });
    }
  }

  function build(mount, key) {
    var walk = WALKS[key];
    if (!walk) return;
    var current = 0;
    var root = document.createElement("section");
    root.className = "walk";
    var toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "walk-toggle";
    toggle.setAttribute("aria-expanded", "false");
    var body = document.createElement("div");
    body.className = "walk-body";
    body.hidden = true;
    var pre = document.createElement("pre");
    pre.className = "walk-code";
    var code = document.createElement("code");
    walk.lines.forEach(function (line, lineIndex) {
      var lineEl = document.createElement("span");
      lineEl.className = "line";
      lineEl.setAttribute("data-line", String(lineIndex));
      line.forEach(function (token) {
        var span = document.createElement("span");
        span.textContent = token.t;
        if (token.k) span.className = "tok-" + token.k;
        if (token.id) {
          span.className = (span.className ? span.className + " " : "") + "hl";
          span.setAttribute("data-id", token.id);
        }
        lineEl.appendChild(span);
      });
      code.appendChild(lineEl);
    });
    pre.appendChild(code);
    var laneBox = document.createElement("div");
    laneBox.className = "lane-box";
    var stepTitle = document.createElement("p");
    stepTitle.className = "step-title";
    var stepNote = document.createElement("p");
    stepNote.className = "step-note";
    var nav = document.createElement("div");
    nav.className = "walk-nav";
    var prev = document.createElement("button");
    prev.type = "button";
    prev.className = "prev";
    var count = document.createElement("span");
    count.className = "walk-count";
    var next = document.createElement("button");
    next.type = "button";
    next.className = "next";
    var termToggle = document.createElement("button");
    termToggle.type = "button";
    termToggle.className = "term-toggle";
    termToggle.setAttribute("aria-expanded", "false");
    var term = document.createElement("aside");
    term.className = "walk-term";
    var termBar = document.createElement("div");
    termBar.className = "term-bar";
    var termLabel = document.createElement("span");
    termLabel.className = "term-label";
    var termClose = document.createElement("button");
    termClose.type = "button";
    termClose.className = "term-close";
    var termBody = document.createElement("div");
    termBody.className = "walk-term-body";
    termBar.appendChild(termLabel);
    termBar.appendChild(termClose);
    term.appendChild(termBar);
    term.appendChild(termBody);
    function setTerm(open) {
      root.classList.toggle("is-term", open);
      termToggle.setAttribute("aria-expanded", open ? "true" : "false");
    }
    termToggle.addEventListener("click", function () {
      setTerm(!root.classList.contains("is-term"));
    });
    termClose.addEventListener("click", function () {
      setTerm(false);
    });
    prev.addEventListener("click", function () {
      if (current > 0) {
        current -= 1;
        paint(root, walk, current);
      }
    });
    next.addEventListener("click", function () {
      if (current < walk.steps.length - 1) {
        current += 1;
        paint(root, walk, current);
      }
    });
    nav.appendChild(prev);
    nav.appendChild(count);
    nav.appendChild(next);
    nav.appendChild(termToggle);
    var stage = document.createElement("div");
    stage.className = "walk-stage";
    stage.appendChild(pre);
    stage.appendChild(nav);
    stage.appendChild(term);
    body.appendChild(stage);
    body.appendChild(laneBox);
    body.appendChild(stepTitle);
    body.appendChild(stepNote);
    toggle.addEventListener("click", function () {
      var open = body.hidden;
      body.hidden = !open;
      root.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    root.appendChild(toggle);
    root.appendChild(body);
    mount.appendChild(root);

    function relabel() {
      var ko = lang() !== "en";
      toggle.textContent = ko ? titles[key][0] : titles[key][1];
      prev.textContent = "▲";
      next.textContent = "▼";
      prev.setAttribute("aria-label", ko ? "이전" : "Previous");
      next.setAttribute("aria-label", ko ? "다음" : "Next");
      termToggle.textContent = ko ? "결과" : "Out";
      termLabel.textContent = ko ? "출력" : "Output";
      termClose.textContent = ko ? "닫기" : "Close";
      paint(root, walk, current);
    }
    relabel();
    root._relabel = relabel;
  }

  Array.prototype.forEach.call(document.querySelectorAll(".walk-mount"), function (mount) {
    build(mount, mount.getAttribute("data-walk"));
  });

  var langButton = document.getElementById("lang-toggle");
  if (langButton) {
    langButton.addEventListener("click", function () {
      Array.prototype.forEach.call(document.querySelectorAll(".walk"), function (root) {
        if (root._relabel) root._relabel();
      });
    });
  }
})();
