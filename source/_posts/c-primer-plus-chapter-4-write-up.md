---
title: 'C Primer Plus: Chapter 4 Write-up'
date: 2026-11-23 09:24:28
tags: [C Primer Plus, Learning Notes, Input/Output, C Character Strings]
categories: [C Programming]
mathjax: true
---

# 4. Character Strings and Formatted Input/Output

## 4.1 Core Concepts

### 4.1.1 Character Strings

A character string is a series of  one or more characters. Here is an example of a string:
```plaintext
"Zing went the strings of my heart!"
```

The double quotation marks are not part of the string. They inform the compiler that they enclose a string, just as single quotation marks identify a character constant.

### 4.1.2 Type char Arrays

Strings in C are stored in an array of type `char` which consists of adjacent memory locations. 

<!-- more -->

### 4.1.3 The Null Character

Characters in a string are stored in adjacent memory cells, one character per cell, and the last one is the null character `\0` which means the end of a string. The ASCII code value of `\0` is `0`. When a program declares `char name[40]`, it means that it could hold up to `39` characters in addition to the null character.

Normally, you do not have to put the null character into an array yourself. The compiler takes care of it.

<table style="border-collapse: collapse;">
    <tr>
        <td style="border: 1px solid #000; padding: 4px 10px; text-align: center">Z</td>
        <td style="border: 1px solid #000; padding: 4px 10px; text-align: center">i</td>
        <td style="border: 1px solid #000; padding: 4px 10px; text-align: center">n</td>
        <td style="border: 1px solid #000; padding: 4px 10px; text-align: center">g</td>
        <td style="border: 1px solid #000; padding: 4px 10px; text-align: center"> </td>
        <td style="border: 1px solid #000; padding: 4px 10px; text-align: center">w</td>
        <td style="border: 1px solid #000; padding: 4px 10px; text-align: center">e</td>
        <td style="border: 1px solid #000; padding: 4px 10px; text-align: center">n</td>
        <td style="border: 1px solid #000; padding: 4px 10px; text-align: center">t</td>
        <td style="border: 1px solid #000; padding: 4px 10px; text-align: center"> </td>
        <td style="border: 1px solid #000; padding: 4px 10px; text-align: center">t</td>
        <td style="border: 1px solid #000; padding: 4px 10px; text-align: center">h</td>
        <td style="border: 1px solid #000; padding: 4px 10px; text-align: center">e</td>
        <td style="border: 1px solid #000; padding: 4px 10px; text-align: center"> </td>
        <td style="border: 1px solid #000; padding: 4px 10px; text-align: center">s</td>
        <td style="border: 1px solid #000; padding: 4px 10px; text-align: center">t</td>
        <td style="border: 1px solid #000; padding: 4px 10px; text-align: center">r</td>
        <td style="border: 1px solid #000; padding: 4px 10px; text-align: center">i</td>
        <td style="border: 1px solid #000; padding: 4px 10px; text-align: center">n</td>
        <td style="border: 1px solid #000; padding: 4px 10px; text-align: center">g</td>
        <td style="border: 1px solid #000; padding: 4px 10px; text-align: center">s</td>
        <td style="border: 1px solid #000; padding: 4px 10px; text-align: center"> </td>
        <td style="border: 1px solid #000; padding: 4px 10px; text-align: center">o</td>
        <td style="border: 1px solid #000; padding: 4px 10px; text-align: center">f</td>
        <td style="border: 1px solid #000; padding: 4px 10px; text-align: center"> </td>
        <td style="border: 1px solid #000; padding: 4px 10px; text-align: center">m</td>
        <td style="border: 1px solid #000; padding: 4px 10px; text-align: center">y</td>
        <td style="border: 1px solid #000; padding: 4px 10px; text-align: center"> </td>
        <td style="border: 1px solid #000; padding: 4px 10px; text-align: center">h</td>
        <td style="border: 1px solid #000; padding: 4px 10px; text-align: center">e</td>
        <td style="border: 1px solid #000; padding: 4px 10px; text-align: center">a</td>
        <td style="border: 1px solid #000; padding: 4px 10px; text-align: center">r</td>
        <td style="border: 1px solid #000; padding: 4px 10px; text-align: center">t</td>
        <td style="border: 1px solid #000; padding: 4px 10px; text-align: center">!</td>
        <td style="border: 1px solid #000; padding: 4px 10px; text-align: center">\0</td>
    </tr>
</table>

 ### 4.1.4 Declaration of strings

```c
char name[40];
```

### 4.1.5 The `strlen()` Function

The `string.h` file contains function prototypes for several string-related functions, including `strlen()`. Therefore, you should include `string.h` when you use the `strlen()` function. (By the way, some pre-ANSI Unix systems use `strings.h` instead of `string.h` to contain declarations for string functions.) The `strlen()` function gives the length of a string in characters. 

### 4.1.6 Constants

Constants are fixed values during program execution. 

```c
circumference = 3.14159 * diameter;
```

Here, the constant 3.14159 represents the world-famous constant pi($\pi$). To use a constant, you can just type the actual value directly. However, there are good reasons to use a symbolic constant instead.

- A name tells you more than a number does.
- If you have used a constant in several places, you only need to alter the definition of the symbolic constant to make it work.

There are different ways of setting up a symbolic constant.

- Declare a variable and set it equal to the desired constant. (The variable `taxrate` may change its value by accident.)
  ```c
  float taxrate;
  taxrate = 0.015;
  ```

- Use C preprocessor `#define`
  ```c
  #define TAXRATE 0.015
  ```

  When your program is compiled, the value 0.015 will be substituted everywhere you have used `TAXRATE`. This is called a compile-time substitution. By the time you run the program, all the substitutions have already been made. Such define constants are often termed *manifest constants*.

  The `#define` statement can be used for character and string constants, too.

- The `const` Modifier
  C90 added a second way to create symbolic constants—using the `const` keyword to convert a declaration for a variable into a declaration for a constant:

  ```c
  const int MONTHS = 12;		// MONTHS a symbolic constant for 12
  ```

  This makes `MONTHS` into a read-only value. That is, you can display `MONTHS` and use it in calculations, but you cannot alter the value of `MONTHS`.

Some symbolic constants are defined in two header files.

- Some symbolic constants from `limits.h`

  | Symbolic Constant | Represents                         |
  | ----------------- | ---------------------------------- |
  | `CHAR_BIT`        | Number of bits in a `char`         |
  | `CHAR_MAX`        | Maximum char value                 |
  | `CHAR_MIN`        | Minimum `char` value               |
  | `SCHAR_MAX`       | Maximum `signed char` value        |
  | `SCHAR_MIN`       | Minimum `signed char` value        |
  | `UCHAR_MAX`       | Maximum `unsigned char` value      |
  | `SHRT_MAX`        | Maximum `short` value              |
  | `SHRT_MIN`        | Minimum `short` value              |
  | `USHRT_MAX`       | Maximum `unsigned short` value     |
  | `INT_MAX`         | Maximum `int` value                |
  | `INT_MIN`         | Minimum `int` value                |
  | `UINT_MAX`        | Maximum `unsigned int` value       |
  | `LONG_MAX`        | Maximum `long` value               |
  | `LONG_MIN`        | Minimum `long` value               |
  | `ULONG_MAX`       | Maximum `unsigned long` value      |
  | `LLONG_MAX`       | Maximum `long long` value          |
  | `LLONG_MIN`       | Minimum `long long` value          |
  | `ULLONG_MAX`      | Maximum `unsigned long long` value |

- Some symbolic constants from `float.h`

  | Symbolic Constant | Represents                                                   |
  | ----------------- | ------------------------------------------------------------ |
  | `FLT_MANT_DIG`    | Number of bits in the mantissa of a float                    |
  | `FLT_DIG`         | Minimum number of significant decimal digits for a float     |
  | `FLT_MIN_10_EXP`  | Minimum base-10 negative exponent for a `float` with a full set of significant figures |
  | `FLT_MAX_10_EXP`  | Maximum base-10 positive exponent for a `float`              |
  | `FLT_MIN`         | Minimum value for a positive `float` retaining full precision |
  | `FLT_MAX`         | Maximum value for a positive `float`                         |
  | `FLT_EPSILON`     | Difference between `1.00` and the least `float` value greater than `1.00` |

### 4.1.7 Conversion Specifiers and the Resulting Printed Output

| Conversion | Output Specification                                         |
| ---------- | ------------------------------------------------------------ |
| `%a`       | Floating-point number, hexadecimal digits and p-notation (C99/C11). |
| `%A`       | Floating-point number, hexadecimal digits and p-notation (C99/C11). |
| `%c`       | Single character.                                            |
| `%d`       | Signed decimal integer.                                      |
| `%e`       | Floating-point number, e-notation.                           |
| `%E`       | Floating-point number, e-notation.                           |
| `%f`       | Floating-point number, decimal notation.                     |
| `%g`       | Use `%f` or `%e`, depending on the value. The `%e` style is used if the exponent is less than `-4` or greater than or equal to the precision. |
| `%G`       | Use `%f` or `%E`, depending on the value. The `%E` style is used if the exponent is less than `-4` or greater than or equal to the precision. |
| `%i`       | Signed decimal integer (same as `%d`).                       |
| `%o`       | Unsigned octal integer.                                      |
| `%p`       | A pointer.                                                   |
| `%s`       | Character string.                                            |
| `%u`       | Unsigned decimal integer.                                    |
| `%x`       | Unsigned hexadecimal integer, using hex digits `0f`.         |
| `%X`       | Unsigned hexadecimal integer, using hex digits `0F`.         |
| `%%`       | Prints a percent sign.                                       |

### 4.1.8 Conversion Specification Modifiers for `printf()`

| Modifier     | Meaning                                                      |
| ------------ | ------------------------------------------------------------ |
| flag         | The five flags (`-`, `+`, space, `#`, and `0`) are described in the next table. Zero or more flags may be present.<br />Example: `"%-10d"`. |
| digits(s)    | The minimum field width. A wider field will be used if the printed number or string won't fit in the field.<br />Example: `"%4d"` |
| *.digits(s)* | Precision. For `%e`, `%E`, and `%f` conversions, the number of digits to be printed to the right of the decimal. For `%g` and `%G` conversions, the maximum number of significant digits. For `%s` conversions, the maximum number of characters to be printed. For integer conversions, the minimum number of digits to appear; leading zeros are used if necessary to meet this minimum. Using only `.` implies a following zero, so `%.f` is the same as `%.0f`.<br />Example: `"%5.2f"` prints a float in a field five characters wide with two digits after the decimal point. |
| `h`          | Used with an integer conversion specifier to indicate a `short int` or `unsigned short int` value.<br />Examples: `"hu"`, `"%hx"`, and `"%6.4hd"`. |
| `hh`         | Used with an integer conversion specifier to indicate a `signed char` or `unsigned char` value.<br />Examples: `"%hhu"`, `"%hhx"`, and `"%6.4hhd"`. |
| `j`          | Used with an integer conversion specifier to indicate an `intmax_t` or `uintmax_t` value; there are types defined in `stdint.h`.<br />Examples: `"%jd"` and `"%8jX"`. |
| `l`          | Used with an integer conversion specifier to indicate a `long int` or `unsigned long int`.<br />Examples: `"%ld"` and `"%8lu"`. |
| `ll`         | Used with an integer conversion specifier to indicate a `long long int` or `unsigned long long int`. (C99).<br />Examples: `%lld` and `"%8llu"`. |
| `L`          | Used with a floating-point conversion specifier to indicate a long double value.<br />Examples: `"%Lf"` and `"%10.4Le"`. |
| `t`          | Used with an integer conversion specifier to indicate a ptrdiff_t value. This is the type corresponding to the difference between two pointers. (C99).<br />Examples: `"%td"` and `"%12ti"`. |
| `z`          | Used with an integer conversion specifier to indicate a `size_t` value. This is the type returned by `sizeof`. (C99).<br />Examples: `"%zd"` and `"%12zx"`. |

### 4.1.9 The `printf()` Flags

| Flag  | Meaning                                                      |
| ----- | ------------------------------------------------------------ |
| `-`   | The item is left-justified; that is, it is printed beginning at the left of the field.<br />Example: `"%-20s"` |
| `+`   | Signed values are displayed with a plus sign, if positive, and with a minus sign, if negative.<br />Example: `"%+6.2f"`. |
| space | Signed values are displayed with a leading space (but no sign) if positive and with a minus sign if negative. A `+` flag overrides a space.<br />Example: `"% 6.2f"` |
| `#`   | Use an alternative form for the conversion specification. Produces an initial 0 for the `%o` form and an initial `0x` or `0X` for the `%x` or `%X` form, respectively. For all floating-point forms. `#` guarantees that a decimal-point character is printed, even if no digits follow. For `%g` and `%G` forms, it prevents trailing zeros from being removed.<br />Examples: `"%#o"`, `"%#8.0f"`, and `"%+#10.3E"`. |
| `0`   | For numeric forms, pad the field width with leading zeros instead of with spaces. This flag is ignored if a `-` flag is present or if, for an integer form, a precision is specified.<br />Examples: `"%0101d"` and `"%08.3f"`. |

### 4.1.10 ANSI C Conversion Specifiers for `scanf()`

| Conversion Specifier   | Meaning                                                      |
| ---------------------- | ------------------------------------------------------------ |
| `%c`                   | Interpret input as a character.                              |
| `%d`                   | Interpret input as a signed decimal integer.                 |
| `%e`, `%f`, `%g`, `%a` | Interpret input as a floating-point number (`%a` is C99).    |
| `%E`, `%F`, `%G`, `%A` | Interpret input as a floating-point number (`%a` is C99).    |
| `%i`                   | Interpret input as a signed decimal integer.                 |
| `%o`                   | Interpret input as a signed octal integer.                   |
| `%p`                   | Interpret input as a pointer (an address).                   |
| `%s`                   | Interpret input as a string. Input begins with the first non-whitespace character and includes everything up to the next whitespace character. |
| `%u`                   | Interpret input as an unsigned decimal integer.              |
| `%x`, `%X`             | Interpret input as a signed hexadecimal integer.             |

### 4.1.11 Conversion Modifiers for `scanf()`

| Modifier         | Meaning                                                      |
| ---------------- | ------------------------------------------------------------ |
| *                | Suppress assignment (see text).<br />Example: `"%*d"`.       |
| digit(s)         | Maximum field width. Input stops when the maximum field width is reached or when the first whitespace character is encountered, whichever comes first.<br />Example: `"%10s"` |
| `hh`             | Read an integer as a signed `char` or `unsigned char`.<br />Examples: `"hhd"`, `"%hhu"`. |
| `ll`             | Read an integer as a `long long` or unsigned `long long` (C99).<br />Examples: `%lld`, `%llu`. |
| `h`, `l`, or `L` | Examples: `"%hd"`, `"%hi"`, `"%ho"`...                       |
| `j`              | When followed by an integer specifier, indicates using the `intmax_t` or `uintmax_t` type (C99).<br />Examples: `"%jd"`, `"%ju"`. |
| `z`              | When followed by an integer specifier, indicates using the type returned by `sizeof` (C99).<br />Examples: `"%zd"`, `"%zo"`. |
| `t`              | When followed by an integer specifier, indicates using the type used to represent the difference between two pointers(C99).<br />Examples: `"%td"`, `"%tx".` |

## 4.2 Pitfalls

### 4.2.1 Strings Versus Characters

The string constant `"x"` is not the same as the character constant 'x'. One difference is that 'x' is a basic type (`char`), but `"x"` is a derived type, an array of char. A second difference is that "x" really consists of two characters, `'x'` and `'\0'`, the null character.

<center>'x' the character stored like <span style="border:1px solid #000; padding:1px 3px;">x</span></center>

<center>"x" the string stored like <span style="border:1px solid #000; padding:1px 3px;">x</span><span style="border:1px solid #000; padding:1px 3px;">\0</span></center>

### 4.2.2 `strlen()` Versus `sizeof`

The `sizeof` operator gives the size of things in bytes. The `strlen()` function gives the length of a string in characters. You can tell the difference in [4.3.3 `praise2.c`](#4-3-3-praise2-c)

|                    Declaration                     | Return value of `strlen()` | Return value of `sizeof()` |
| :------------------------------------------------: | :------------------------: | :------------------------: |
| `#define PRAISE "You are an extraordinary being."` |            `31`            |            `32`            |
|          `char name[40] = "Serendipity"`           |            `11`            |            `40`            |

### 4.2.3 `sizeof`

When you use `sizeof` operator, parentheses are required for types but are optional for particular quantities.

| Usage of `sizeof` |     Judgement      |
| :---------------: | :----------------: |
|  `sizeof (int)`   | :white_check_mark: |
|   `sizeof int`    |        :x:         |
|  `sizeof (name)`  | :white_check_mark: |
|   `sizeof name`   | :white_check_mark: |
|  `sizeof (6.28)`  | :white_check_mark: |
|   `sizeof 6.28`   | :white_check_mark: |

`sizeof` returns a size in bytes, but the C standard only guarantees it is *some* unsigned integer type — it could be `unsigned int`, `unsigned long`, or `unsigned long long`, depending on the system. So printing a `sizeof` result with `printf()` might require `%u` on one system, `%lu` on another, and `%llu` on a third, forcing you to change your program when moving between systems.

C solves this with `size_t`: `stddef.h` (included via `stdio.h`) defines `size_t` as whatever unsigned type the system uses for `sizeof`. To print it, `printf()` provides the `z` modifier.

Similarly, C defines `ptrdiff_t` for the signed integer type used for the difference between two addresses, with the `t` modifier for printing.

### 4.2.4 `#define`

```c
/* the following is wrong */
#define TOES = 20
```

If you do this, `TOES` is replaced by `= 20` not just `20`. In that case, a statement such as

```c
digits = fingers + TOES;
```

is converted to the following misrepresentation:

```c
digits = fingers + = 20;
```

### 4.2.5 `printf()` and `scanf()`

The functions `printf()` and `scanf()` enable you to communicate with a program. They are called *input/output functions* or *I/O functions* for short. They are not the only I/O functions you can use with C, but they are the most versatile.

Although `printf()` is an output function and `scanf()` is an input function, both work much the same, each using a control string and a list of arguments.

### 4.2.6 Conversion of float Arguments

`printf()` has conversion specifiers for `double` and `long double`, but none for `float`. That's because `float` arguments are automatically converted to `double` before being passed to `printf()` (and to any function without an explicit prototype). This was true in K&R C, and ANSI C kept the behavior to avoid breaking existing programs. So under either standard, you never need a special specifier for `float` — just use the `double` specifiers.

## 4.3 Key Examples

### 4.3.1 The `talkback.c` Program

```c
// talkback.c -- nosy, informative program
#include <stdio.h>
#include <string.h>		// for strlen() prototype
#define DENSITY 62.4		// human density in lbs per cu ft

int main()
{
    float weight, volume;
    int size, letters;
    char names[40];		// name is an array of 40 chars

    printf("Hi! What's your first name?\n");
    scanf("%s", names);
    printf("%s, what's your weight in pounds?\n", names);
    scanf("%f", &weight);
    size = sizeof names;
    letters = strlen(names);
    volume = weight / DENSITY;
    printf("Well, %s, your volume is %2.2f cubic feet\n",
        names, volume);
    printf("Also, your first name has %d letters,\n",
        letters);
    printf("and we have %d bytes to store it.\n", size);

    return 0;
}
```

Running `talkback.c` produces results such as the following:

```plaintext
Hi! What's your first name?
Christine
Christine, what's your weight in pounds?
154
Well, Christine, your volume is 2.47 cubic feet.
Also, your first name has 9 letters,
and we have 40 bytes to store it.
```

New features:

- Array
- Specifier `%s`
- C preprocessor `#define`
- C function `strlen`

### 4.3.2 The `praise1.c` Program

```c
/* praise1.c -- uses an assortment of strings */
#include <stdio.h>
#define PRAISE "You are an extraordinary being."
int main(void)
{
    char name[40];
    
    printf("what's your name?");
    scanf("%s", name);
    printf("Hello, %s. %s\n", name, PRAISE);
    
    return 0;
}
```

The `%s` tells `printf()` to print a string. Running `praise1.c` should produce an output similar to this:

```plaintext
What's your name? Angela Plains
Hello, Angela. You are an extraordinary being.
```

New features:

- `#define`
- `scanf()` with `%s` (Note that `scanf` is used with `%s` to read only a single word, and it stops reading at the first whitespace (blank, tab, or newline) it encounters.)

### 4.3.3 The `praise2.c` program

```c
/* praise2.c */
// try the %u or %lu specifiers if your implementation
// does not recognize the %zd specifier
#include <stdio.h>
#include <string.h>		/* provides strlen() prototype */
#define PRAISE "You are an extraordinary being."
int main(void)
{
    char name[40];
    printf("What's your name?");
    scanf("%s", name);
    printf("Hello, %s. %s\n", name, PRAISE);
    printf("Your name of %zd letters occupies %zd memory cells.\n", 
           strlen(name), sizeof name);
    printf("The phrase of praise has %zd letters", strlen(PRAISE));
    printf("and occupies %zd memory cells.\n", sizeof PRAISE);
    
    return 0;
}
```

New features:

- `strlen()`

Output:

```plaintext
What's your name? Serendipity Chance
Hello, Serendipity. You are an extraordinary being.
Your name of 11 letters occupies 40 memory cells.
The phrase of praise has 31 letters and occupies 32 memory cells.
```

### 4.3.4 The `pizza.c` Program

```c
/* pizza.c -- uses defined constants in a pizza context */
#include <stdio.h>
#define PI 3.14159
int main(void)
{
    float area, circum, radius;

    printf("What is the radius of your pizza?\n");
    scanf("%f", &radius);
    area = PI * radius * radius;
    circum = 2.0 * PI * radius;
    printf("Your basic pizza parameters are as follows:\n");
    printf("circumference = %1.2f, area = %1.2f\n", circum,
        area);
    return 0;
}
```

Output:

```plaintext
What is the radius of your pizza?
6.0
Your basic pizza parameters are as follows:
circumference = 37.70, area = 113.10
```

### 4.3.5 The `defines.c` Program

```c
// defines.c -- uses defined constants from limit.h and float.
#include <stdio.h>
#include <limits.h>     // integer limits
#include <float.h>      // floating-point limits
int main(void)
{
    printf("Some number limits for this system:\n");
    printf("Biggest int: %d\n", INT_MAX);
    printf("Smallest long long: %lld\n", LLONG_MIN);
    printf("One byte = %d bits on this system.\n", CHAR_BIT);
    printf("Largest double: %e\n", DBL_MAX);
    printf("Smallest normal float: %e\n", FLT_MIN);
    printf("float precision = %d digits\n", FLT_DIG);
    printf("float epsilon = %e\n", FLT_EPSILON);

    return 0;
}
```

Output:

```plaintext
Some number limits for this system:
Biggest int: 2147483647
Smallest long long: -9223372036854775808
One byte = 8 bits on this system.
Largest double: 1.797693e+308
Smallest normal float: 1.175494e-38
float precision = 6 digits
float epsilon = 1.192093e-07
```

### 4.3.6 The `printout.c` program

```c
/* printout.c -- uses conversion specifiers */
#include <stdio.h>
#define PI 3.141593
int main(void)
{
    int number = 7;
    float pies = 12.75;
    int cost = 7800;

    printf("The %d contestants ate %f berry pies.\n", number,
           pies);
    printf("The value of pi is %f.\n", PI);
    printf("Farewell! thou art too dear for my possessing,\n");
    printf("%c%d\n", '$', 2 * cost);

    return 0;
}
```

Output:

```plaintext
The 7 contestants ate 12.750000 berry pies.
The value of pi is 3.141590.
Farewell! thou art too dear for my possessing,
$15600
```

### 4.3.7 The `width.c` program

```c
/* width.c -- field widths */
#include <stdio.h>
#define PAGES 959
int main(void)
{
    printf("*%d*\n", PAGES);
    printf("*%2d*\n", PAGES);
    printf("*%10d*\n", PAGES);
    printf("*%-10d*\n", PAGES);

    return 0;
}
```

Output:

```plaintext
*959*
*959*
*       959*
*959       *
```

### 4.3.8 The `floats.c` program

```c
// floats.c -- some floating-point combinations
#include <stdio.h>

int main(void)
{
    const double RENT = 3852.99;  // const-style constant

    printf("*%f*\n", RENT);
    printf("*%e*\n", RENT);
    printf("*%4.2f*\n", RENT);
    printf("*%3.1f*\n", RENT);
    printf("*%10.3f*\n", RENT);
    printf("*%10.3E*\n", RENT);
    printf("*%+4.2f*\n", RENT);
    printf("*%010.2f*\n", RENT);

    return 0;
}
```

Output:

```plaintext
*3852.990000*
*3.852990e+03*
*3852.99*
*3853.0*
*  3852.990*
* 3.853E+03*
*+3852.99*
*0003852.99*
```

### 4.3.9 The `flags.c` program

```c
/* flags.c -- illustrates some formatting flags */
#include <stdio.h>
int main(void)
{
    printf("%x %X %#x\n", 31, 31, 31);
    printf("**%d**% d**% d**\n", 42, 42, -42);
    printf("**%5d**%5.3d**%05d**%05.3d**\n", 6, 6, 6, 6);

    return 0;
}
```

Output:

```plaintext
1f 1F 0x1f
**42** 42**-42**
**    6**  006**00006**  006**
```

### 4.3.10 The `stringf.c` program

```c
/* stringf.c -- string formatting */
#include <stdio.h>
#define BLURB "Authentic imitation!"
int main(void)
{
    printf("[%2s]\n", BLURB);
    printf("[%24s]\n", BLURB);
    printf("[%24.5s]\n", BLURB);
    printf("[%-24.5s]\n", BLURB);

    return 0;
}
```

Output:

```plaintext
[Authentic imitation!]
[    Authentic imitation!]
[                   Authe]
[Authe                   ]
```

### 4.3.11 The `intconv.c` program

```c
/* intconv.c -- some mismatched integer conversions */
#include <stdio.h>
#define PAGES 336
#define WORDS 65618
int main(void)
{
    short num = PAGES;
    short mnum = -PAGES;

    printf("num as short and unsigned short:  %hd %hu\n", num,
            num);
    printf("-num as short and unsigned short: %hd %hu\n", mnum,
            mnum);
    printf("num as int and char: %d %c\n", num, num);
    printf("WORDS as int, short, and char: %d %hd %c\n",
            WORDS, WORDS, WORDS);
   return 0;
}
```

Output:

```plaintext
num as short and unsigned short: 336 336
-num as short and unsigned short: -336 65200
num as int and char: 336 P
WORDS as int, short, and char: 65618 82 R
```

Explanation:

Two's complement and truncation.
`336 % 256 = 80` → `'P'`; `65618 % 65536 = 82` → `'R'`.

### 4.3.12 The `floatcnv.c` Program

```c
/* floatcnv.c -- mismatched floating-point conversions */
#include <stdio.h>
int main(void)
{
    float n1 = 3.0;
    double n2 = 3.0;
    long n3 = 2000000000;
    long n4 = 1234567890;

    printf("%.1e %.1e %.1e %.1e\n", n1, n2, n3, n4);
    printf("%ld %ld\n", n3, n4);
    printf("%ld %ld %ld %ld\n", n1, n2, n3, n4);

    return 0;
}
```

Output:

```plaintext
3.0e+00 3.0e+00 9.9e-315 6.2e-307
2000000000 1234567890
0 0 2000000000 1234567890
```

Explanation:

Specifiers should match the argument type.

### 4.3.13 The `prntval.c` Program

```c
/* prntval.c -- finding printf()'s return value */
#include <stdio.h>
int main(void)
{
    int bph2o = 212;
    int rv;

    rv = printf("%d F is water's boiling point.\n", bph2o);
    printf("The printf() function printed %d characters.\n",
             rv);
    return 0;
}
```

Output:

```plaintext
212 F is water's boiling point.
The printf() function printed 32 characters.
```

### 4.3.14 The `longstrg.c` Program

```c
/* longstrg.c –– printing long strings */
#include <stdio.h>
int main(void)
{
    printf("Here's one way to print a ");
    printf("long string.\n");
    printf("Here's another way to print a \
long string.\n");
    printf("Here's the newest way to print a "
        "long string.\n");      /* ANSI C */
    return 0;
}
```

Output:
```
Here's one way to print a long string.
Here's another way to print a long string.
Here's the newest way to print a long string.
```

### 4.3.15 The `input.c` Program

```c
// input.c -- when to use &
#include <stdio.h>
int main(void)
{
    int age;            // variable
    float assets;       // variable
    char pet[30];       // string

    printf("Enter your age, assets, and favorite pet.\n");
    scanf("%d %f", &age, &assets);  // use the & here
    scanf("%s", pet);               // no & for char array
    printf("%d $%.2f %s\n", age, assets, pet);

    return 0;
}
```

Output:

```plaintext
Enter your age, assets, and favorite pet.
38
92360.88 llama
38 $92360.88 llama
```

### 4.3.16 The `varwid.c` Program

```c
/* varwid.c -- uses variable-width output field */
#include <stdio.h>
int main(void)
{
    unsigned width, precision;
    int number = 256;
    double weight = 242.5;

    printf("Enter a field width:\n");
    scanf("%d", &width);
    printf("The number is :%*d:\n", width, number);
    printf("Now enter a width and a precision:\n");
    scanf("%d %d", &width, &precision);
    printf("Weight = %*.*f\n", width, precision, weight);
    printf("Done!\n");

    return 0;
}
```

Output:

```plaintext
Enter a field width:
6
The number is :   256:
Now enter a width and a precision:
8 3
Weight =  242.500
Done!
```

### 4.3.17 The `skip2.c` Program

```c
/* skiptwo.c -- skips over first two integers of input */
#include <stdio.h>
int main(void)
{
    int n;

    printf("Please enter three integers:\n");
    scanf("%*d %*d %d", &n);
    printf("The last integer was %d\n", n);

    return 0;
}
```

Output:

```plaintext
Please enter three integers:
2013 2014 2015
The last integer was 2015
```

## 4.4 Review Questions

1. Run Listing 4.1 again, but this time give your first and last name when it asks you for your first name. What happens? Why?
   **Answer:**

   ```c
   // talkback.c -- nosy, informative program
   #include <stdio.h>
   #include <string.h>		// for strlen() prototype
   #define DENSITY 62.4		// human density in lbs per cu ft
   
   int main(void)
   {
       float weight, volume;
       int size, letters;
       char names[40];		// name is an array of 40 chars
   
       printf("Hi! What's your first name?\n");
       scanf("%s", names);
       printf("%s, what's your weight in pounds?\n", names);
       scanf("%f", &weight);
       size = sizeof names;
       letters = strlen(names);
       volume = weight / DENSITY;
       printf("Well, %s, your volume is %2.2f cubic feet\n",
           names, volume);
       printf("Also, your first name has %d letters,\n",
           letters);
       printf("and we have %d bytes to store it.\n", size);
   
       return 0;
   }
   ```

   Here is the output.

   ```plaintext
   Hi! What's your first name?
   Will Lee
   Will, what's your weight in pounds?
   Well, Will, your volume is -1720740.00 cubic feet
   Also, your first name has 4 letters,
   and we have 40 bytes to store it.
   ```

   The first `scanf()` reads the first non-whitespace character from the input and stops when it reads the next whitespace. Therefore, the value of `name` is `"Will"`.  The second `scanf()` continues to read `Lee` which does not consist of a floating-point value. Therefore, the  variable `weight` would get a junk value.

2. Assuming that each of the following examples is part of a complete program, what will each one print?

   **a.**

   ```c
   printf("He sold the painting for $%2.2f.\n", 2.345e2);
   ```

   **b.**

   ```c
   printf("%c%c%c\n", 'H', 105, '\41');
   ```

   **c.**

   ```c
   #define Q "His Hamlet was funny without being vulgar."
   
   printf("%s\nhas %d characters.\n", Q, strlen(Q));
   ```

   **d.**

   ```c
   printf("Is %2.2e the same as %2.2f?\n", 1201.0, 1201.0);
   ```

   **Answer:**

   ```plaintext
   He sold the painting for $234.50.
   Hi!
   His Hamlet was funny without being vulgar.
   has 42 characters.
   Is 1.20e+03 the same as 1201.00?
   ```

3. In Question 2c, what changes could you make so that string Q is printed out enclosed in double quotation marks?
   **Answer:** Add a `\"` on each side of `%s`.

4. It's find the error time!

   ```c
   define B booboo
   define X 10
   main(int)
   {
      int age;
      char name;
   
      printf("Please enter your first name.");
      scanf("%s", name);
      printf("All right, %c, what's your age?\n", name);
      scanf("%f", age);
      xp = age + X;
      printf("That's a %s! You must be at least %d.\n", B, xp);
      rerun 0;
   }
   ```

   **Answer:** The correct version is as follows.

   ```c
   #include <stdio.h>
   #define B "booboo"
   #define X 10
   int main(void)
   {
       int age;
       char name[40];
       int xp;
   
       printf("Please enter your first name.");
       scanf("%s", name);
       printf("All right, %s, what's your age?\n", name);
       scanf("%d", &age);
       xp = age + X;
       printf("That's a %s! You must be at least %d.\n", B, xp);
       return 0;
   }
   ```

5. Suppose a program starts as follows:

   ```c
   #define BOOK "War and Peace"
   int main(void)
   {
      float cost = 12.99;
      float percent = 80.0;
   ```

   Construct a `printf()` statement that uses `BOOK`, `cost`, and `percent` to print the following:

   ```plaintext
   This copy of "War and Peace" sells for $12.99.
   That is 80% of list.
   ```

   **Answer:**

   ```c
   #include <stdio.h>
   #define BOOK "War and Peace"
   int main(void)
   {
       float cost = 12.99;
       float percent = 80.0;
       printf("This copy of \"%s\" sells for $%.2f.\n", BOOK, cost);
       printf("That is %.0f%% of list.\n", percent);
       return 0;
   }
   ```

6. What conversion specification would you use to print each of the following?

   a. A decimal integer with a field width equal to the number of digits
   b. A hexadecimal integer in the form `8A` in a field width of 4
   c. A floating-point number in the form `232.346` with a field width of 10
   d. A floating-point number in the form `2.33e+002` with a field width of 12
   e. A string left-justified in a field of width 30
   **Answer:** 
   a. `"%d"`

   b. `"%4X"`

   c. `"%10.3f"`

   d. `"%12.2e"`

   e. `"%-30s"`

7. Which conversion specification would you use to print each of the following?

   a. An unsigned long integer in a field width of 15
   b. A hexadecimal integer in the form `0x8a` in a field width of 4
   c. A floating-point number in the form `2.33E+02` that is left-justified in a field width of 12
   d. A floating-point number in the form `+232.346` in a field width of 10
   e. The first eight characters of a string in a field eight characters wide
   **Answer:**

   a. `"%15lu"`

   b. `"%#4x"`

   c. `"%-12.2E"`

   d. `"%+10.3f"`

   e. `"%8.8s"`

8. What conversion specification would you use to print each of the following?

   a. A decimal integer having a minimum of four digits in a field width of 6
   b. An octal integer in a field whose width will be given in the argument list
   c. A character in a field width of 2
   d. A floating-point number in the form `+3.13` in a field width equal to the number of characters in the number
   e. The first five characters in a string left-justified in a field of width 7

   **Answer:**

   a. `"%6.4d"`

   b. `"%*o"`

   c. `"%2c"`

   d. `"%+5.2f"`

   e. `"%-7.5s"`

9. For each of the following input lines, provide a `scanf()` statement to read it. Also declare any variables or arrays used in the statement.

   a. `101`
   b. `22.32 8.34E-09`
   c. `linguini`
   d. `catch 22`
   e. `catch 22` (but skip over `catch`)

   **Answer:**

   a.

   ```c
   int a;
   scanf("%d", &a);
   ```

   b.

   ```c
   float b1, b2;
   scanf("%f%f", &b1, &b2);
   printf("%f %e\n", b1, b2);
   ```

   c.

   ```c
   char c[10];
   scanf("%s", c);
   printf("%s\n", c);
   ```

   d.

   ```c
   char d[10]; int n;
   scanf("%s %d", d, &n);
   ```

   e.

   ```c
   int e;
   scanf("%*s %d", &e);
   ```

10. What is whitespace?
    **Answer:** Whitespace includes space, tab, and newline.

11. What's wrong with the following statement and how can you fix it?

    ```c
    printf("The double type is %z bytes..\n", sizeof (double));
    ```

    **Answer:**  The correct version is

    ```c
    printf("The double type is %zu bytes..\n", sizeof(double));
    ```

12. Suppose that you would rather use parentheses than braces in your programs. How well would the following work?

    ```c
    #define ( {
    #define ) }
    ```

    **Answer:**  The macro name must be an identifier in the preprocessor.

## 4.5 Programming Exercises

1. Write a program that asks for your first name, your last name, and then prints the names in the format last, first.
   **Answer:**

   ```c
   #include <stdio.h>
   
   int main(void)
   {
   	char first_name[10], last_name[10];
   	printf("Enter your first and last name: ");
   	scanf("%s %s", first_name, last_name);
   	printf("%s, %s\n", last_name, first_name);
   	return 0;
   }
   ```

   Output:

   ```plaintext
   Enter your first and last name: Will Lee
   Lee, Will
   ```

2. Write a program that requests your first name and does the following with it:

   a. Prints it enclosed in double quotation marks
   b. Prints it in a field 20 characters wide, with the whole field in quotes and the name at the right end of the field
   c. Prints it at the left end of a field 20 characters wide, with the whole field enclosed in quotes
   d. Prints it in a field three characters wider than the name

   **Answer:**

   ```c
   #include <stdio.h>
   #include <string.h>
   
   int main(void)
   {
   	char first_name[10];
   	printf("Enter your first name: ");
   	scanf("%s", first_name);
   	printf("\"%s\"\n", first_name);
   	printf("\"%20s\"\n", first_name);
   	printf("\"%-20s\"\n", first_name);
   	printf("%*s\n", strlen(first_name) + 3, first_name);
   	return 0;
   }
   ```

3. Write a program that reads in a floating-point number and prints it first in decimal-point notation and then in exponential notation. Have the output use the following formats (the number of digits shown in the exponent may be different for your system):

   a. The input is `21.3` or `2.1e+001`
   b. The input is `+21.290` or `2.129E+001`

   **Answer:**

   ```c
   #include <stdio.h>
   
   int main(void)
   {
   	float num;
   	scanf("%f", &num);
   	printf("%.1f or %.1e\n", num, num);    /* a: 21.3 或 2.1e+001 */
   	printf("%+.3f or %.3E\n", num, num);   /* b: +21.290 或 2.129E+001 */
   	return 0;
   }
   ```

4. Write a program that requests your height in inches and your name, and then displays the information in the following form:

   ```plaintext
   Dabney, you are 6.208 feet tall
   ```

   Use type `float`, and use `/` for division. If you prefer, request the height in centimeters and display it in meters.

   **Answer:**

   ```c
   #include <stdio.h>
   
   int main(void)
   {
   	char name[10];
   	float height;
   	printf("Enter your name and your height in centimeters: ");
   	scanf("%s %f", name, &height);
   	printf("%s, you are %.2f meters tall.\n", name, height / 100);
   	return 0;
   }
   ```

5. Write a program that requests the download speed in megabits per second (Mbs) and the size of a file in megabytes (MB). The program should calculate the download time for the file. Note that in this context one byte is eight bits. Use type `float`, and use `/` for division. The program should report all three values (download speed, file size, and download time) showing two digits to the right of the decimal point, as in the following:

   ```plaintext
   At 18.12 megabits per second, a file of 2.20 megabytes
   downloads in 0.97 seconds.
   ```

   **Answer:**

   ```c
   #include <stdio.h>
   
   int main(void)
   {
   	float download_speed, file_size, time;
   	printf("Enter the download speed in Mbs and the size of a file in MB: ");
   	scanf("%f %f", &download_speed, &file_size);
   	time = file_size * 8 / download_speed;
   	printf("At %.2f megabits per second, a file of %.2f megabytes\n", download_speed, file_size);
   	printf("downloads in %.2f seconds\n", time);
   	return 0;
   }
   ```

6. Write a program that requests the user's first name and then the user's last name. Have it print the entered names on one line and the number of letters in each name on the following line. Align each letter count with the end of the corresponding name, as in the following:

   ```plaintext
   Melissa Honeybee
         7        8
   ```

   Next, have it print the same information, but with the counts aligned with the beginning of each name.

   ```plaintext
   Melissa Honeybee
   7       8
   ```

   **Answer:**

   ```c
   #include <stdio.h>
   #include <string.h>
   
   int main(void)
   {
   	char first_name[10], last_name[10];
   	int first_name_length;
   	int last_name_length;
   	printf("Enter your first and last name: ");
   	scanf("%s %s", first_name, last_name);
   	first_name_length = strlen(first_name);
   	last_name_length = strlen(last_name);
   	printf("%s %s\n%*d %*d", first_name, last_name, 
   		first_name_length, first_name_length,
   		last_name_length, last_name_length);
   	printf("\n");
   	printf("%s %s\n%-*d %-*d", first_name, last_name,
   		first_name_length, first_name_length,
   		last_name_length, last_name_length);
   
   	return 0;
   }
   ```

7. Write a program that sets a type `double` variable to `1.0/3.0` and a type `float` variable to `1.0/3.0`. Display each result three times—once showing four digits to the right of the decimal, once showing 12 digits to the right of the decimal, and once showing 16 digits to the right of the decimal. Also have the program include `float.h` and display the values of `FLT_DIG` and `DBL_DIG`. Are the displayed values of `1.0/3.0` consistent with these values?
   **Answer:**

   ```c
   #include <stdio.h>
   #include <float.h>
   
   int main(void)
   {
   	float float_num = 1.0 / 3.0;
   	double double_num = 1.0 / 3.0;
   
   	printf("1.0 / 3.0 single-precision floating-point value:\n");
   	printf("%.4f\n", float_num);
   	printf("%.12f\n", float_num);
   	printf("%.16f\n", float_num);
   
   	printf("1.0 / 3.0 double-precision floating-point value:\n");
   	printf("%.4f\n", double_num);
   	printf("%.12f\n", double_num);
   	printf("%.16f\n", double_num);
   
   	printf("Definitions in float.h:\n");
   	printf("FLT_DIG = %d\n", FLT_DIG);
   	printf("DBL_DIG = %d\n", DBL_DIG);
   
   	return 0;
   }
   ```

   Output:

   ```plaintext
   1.0 / 3.0 single-precision floating-point value:
   0.3333
   0.333333343267
   0.3333333432674408
   1.0 / 3.0 double-precision floating-point value:
   0.3333
   0.333333333333
   0.3333333333333333
   Definitions in float.h:
   FLT_DIG = 6
   DBL_DIG = 15
   ```

   `FLT_DIG`/`DBL_DIG` is the number of significant decimal digits guaranteed for `float`/`double`.

8. Write a program that asks the user to enter the number of miles traveled and the number of gallons of gasoline consumed. It should then calculate and display the miles-per-gallon value, showing one place to the right of the decimal. Next, using the fact that one gallon is about 3.785 liters and one mile is about 1.609 kilometers, it should convert the mile-per-gallon value to a liters-per-100-km value, the usual European way of expressing fuel consumption, and display the result, showing one place to the right of the decimal. Note that the U.S. scheme measures the distance traveled per amount of fuel (higher is better), whereas the European scheme measures the amount of fuel per distance (lower is better). Use symbolic constants (using `const` or `#define`) for the two conversion factors.
   **Answer:**

   ```c
   #include <stdio.h>
   
   #define GALLON_TO_LITERS 3.785f
   #define MILE_TO_KILOMETERS 1.609f
   int main(void)
   {
   	float miles, gallons, miles_per_gallon, liters_per_100_km;
   	printf("Enter the number of miles and the number of gallons: ");
   	scanf("%f %f", &miles, &gallons);
   	miles_per_gallon = miles / gallons;
   	printf("miles-per-gallon value: %.1f\n", miles_per_gallon);
   	liters_per_100_km = 1 / miles_per_gallon * GALLON_TO_LITERS / MILE_TO_KILOMETERS * 100;
   	printf("liters-per-100-km value: %.1f\n", liters_per_100_km);
   	return 0;
   }
   ```

   

