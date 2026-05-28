export const GREED_HUNTER_SOURCE = `#include <stdio.h>

void admin_panel() {
    printf("\\n[+] Admin Access Granted\\n");
    printf("[+] Internal GreedHunterAcademy Panel Opened\\n\\n");
}

void student_login() {
    char username[20];

    printf("Enter Username: ");
    scanf("%s", username);

    printf("\\nWelcome %s\\n", username);
}

int main() {

    printf("=====================================\\n");
    printf("     GreedHunterAcademy Labs\\n");
    printf("      Inside The Stack Demo\\n");
    printf("=====================================\\n\\n");

    student_login();

    printf("\\nSession Ended Normally\\n");

    return 0;
}`;

export const PREPROCESSED_OUTPUT = `# 0 "greedHunterDemo.c"
# 0 "<built-in>"
# 0 "<command-line>"
# 1 "/usr/include/stdc-predef.h" 1 3 4
# 0 "<command-line>" 2
# 1 "greedHunterDemo.c"
# 1 "/usr/include/stdio.h" 1 3 4
# 28 "/usr/include/stdio.h" 3 4
# 1 "/usr/include/x86_64-linux-gnu/bits/libc-header-start.h" 1 3 4
# 33 "/usr/include/x86_64-linux-gnu/bits/libc-header-start.h" 3 4
# 1 "/usr/include/features.h" 1 3 4
# 415 "/usr/include/features.h" 3 4
# 1 "/usr/include/features-time64.h" 1 3 4
# 1 "/usr/include/x86_64-linux-gnu/bits/wordsize.h" 1 3 4
# 1 "/usr/include/x86_64-linux-gnu/bits/timesize.h" 1 3 4

typedef long unsigned int size_t;
typedef __builtin_va_list __gnuc_va_list;

typedef unsigned char __u_char;
typedef unsigned short int __u_short;
typedef unsigned int __u_int;
typedef unsigned long int __u_long;
typedef signed char __int8_t;
typedef unsigned char __uint8_t;
typedef signed short int __int16_t;
typedef unsigned short int __uint16_t;
typedef signed int __int32_t;
typedef unsigned int __uint32_t;
typedef signed long int __int64_t;
typedef unsigned long int __uint64_t;

typedef long int __quad_t;
typedef unsigned long int __u_quad_t;
typedef long int __intmax_t;
typedef unsigned long int __uintmax_t;
typedef unsigned long int __dev_t;
typedef unsigned int __uid_t;
typedef unsigned int __gid_t;
typedef unsigned long int __ino_t;
typedef unsigned long int __ino64_t;
typedef unsigned int __mode_t;
typedef unsigned long int __nlink_t;
typedef long int __off_t;
typedef long int __off64_t;
typedef int __pid_t;
typedef long int __clock_t;
typedef unsigned long int __rlim_t;
typedef long int __time_t;
typedef int __clockid_t;
typedef void * __timer_t;
typedef long int __blksize_t;
typedef long int __blkcnt_t;
typedef long int __blkcnt64_t;
typedef long int __ssize_t;
typedef long int __syscall_slong_t;
typedef unsigned long int __syscall_ulong_t;
typedef char *__caddr_t;
typedef long int __intptr_t;
typedef unsigned int __socklen_t;
typedef int __sig_atomic_t;

struct _IO_FILE;
typedef struct _IO_FILE __FILE;
typedef struct _IO_FILE FILE;

struct _IO_FILE {
  int _flags;
  char *_IO_read_ptr;
  char *_IO_read_end;
  char *_IO_read_base;
  char *_IO_write_base;
  char *_IO_write_ptr;
  char *_IO_write_end;
  char *_IO_buf_base;
  char *_IO_buf_end;
  char *_IO_save_base;
  char *_IO_backup_base;
  char *_IO_save_end;
  struct _IO_marker *_markers;
  struct _IO_FILE *_chain;
  int _fileno;
  int _flags2;
  __off_t _old_offset;
  unsigned short _cur_column;
  signed char _vtable_offset;
  char _shortbuf[1];
  __off64_t _offset;
  struct _IO_codecvt *_codecvt;
  struct _IO_wide_data *_wide_data;
  struct _IO_FILE *_freeres_list;
  void *_freeres_buf;
  struct _IO_FILE **_prevchain;
  int _mode;
  char _unused2[15 * sizeof (int) - 5 * sizeof (void *)];
};

typedef __gnuc_va_list va_list;
typedef __off_t off_t;
typedef __ssize_t ssize_t;

extern FILE *stdin;
extern FILE *stdout;
extern FILE *stderr;

extern int remove (const char *__filename);
extern int rename (const char *__old, const char *__new);
extern int fclose (FILE *__stream);
extern FILE *fopen (const char *__restrict __filename, const char *__restrict __modes);
extern int fprintf (FILE *__restrict __stream, const char *__restrict __format, ...);
extern int printf (const char *__restrict __format, ...);
extern int sprintf (char *__restrict __s, const char *__restrict __format, ...);
extern int scanf (const char *__restrict __format, ...);
extern int sscanf (const char *__restrict __s, const char *__restrict __format, ...);
extern int fgetc (FILE *__stream);
extern int getc (FILE *__stream);
extern int getchar (void);
extern int fputc (int __c, FILE *__stream);
extern int putc (int __c, FILE *__stream);
extern int putchar (int __c);
extern char *fgets (char *__restrict __s, int __n, FILE *__restrict __stream);
extern int fputs (const char *__restrict __s, FILE *__restrict __stream);
extern int puts (const char *__s);
extern int ungetc (int __c, FILE *__stream);
extern size_t fread (void *__restrict __ptr, size_t __size, size_t __n, FILE *__restrict __stream);
extern size_t fwrite (const void *__restrict __ptr, size_t __size, size_t __n, FILE *__restrict __s);
extern int fseek (FILE *__stream, long int __off, int __whence);
extern long int ftell (FILE *__stream);
extern void rewind (FILE *__stream);
extern void clearerr (FILE *__stream);
extern int feof (FILE *__stream);
extern int ferror (FILE *__stream);
extern void perror (const char *__s);
extern int fileno (FILE *__stream);

# 2 "greedHunterDemo.c" 2

void admin_panel() {
    printf("\\n[+] Admin Access Granted\\n");
    printf("[+] Internal GreedHunterAcademy Panel Opened\\n\\n");
}

void student_login() {
    char username[20];
    printf("Enter Username: ");
    scanf("%s", username);
    printf("\\nWelcome %s\\n", username);
}

int main() {
    printf("=====================================\\n");
    printf("     GreedHunterAcademy Labs\\n");
    printf("      Inside The Stack Demo\\n");
    printf("=====================================\\n\\n");
    student_login();
    printf("\\nSession Ended Normally\\n");
    return 0;
}`;

export const ASSEMBLY_OUTPUT = `\t.file\t"greedHunterDemo.c"
\t.text
\t.section\t.rodata
.LC0:
\t.string\t"\\n[+] Admin Access Granted"
.LC1:
\t.string\t"[+] Internal GreedHunterAcademy Panel Opened\\n"
\t.text
\t.globl\tadmin_panel
\t.type\tadmin_panel, @function
admin_panel:
.LFB0:
\t.cfi_startproc
\tendbr64
\tpushq\t%rbp
\t.cfi_def_cfa_offset 16
\t.cfi_offset 6, -16
\tmovq\t%rsp, %rbp
\t.cfi_def_cfa_register 6
\tleaq\t.LC0(%rip), %rax
\tmovq\t%rax, %rdi
\tcall\tputs@PLT
\tleaq\t.LC1(%rip), %rax
\tmovq\t%rax, %rdi
\tcall\tputs@PLT
\tnop
\tpopq\t%rbp
\t.cfi_def_cfa 7, 8
\tret
\t.cfi_endproc
.LFE0:
\t.size\tadmin_panel, .-admin_panel
\t.section\t.rodata
.LC2:
\t.string\t"Enter Username: "
.LC3:
\t.string\t"%s"
.LC4:
\t.string\t"\\nWelcome %s\\n"
\t.text
\t.globl\tstudent_login
\t.type\tstudent_login, @function
student_login:
.LFB1:
\t.cfi_startproc
\tendbr64
\tpushq\t%rbp
\t.cfi_def_cfa_offset 16
\t.cfi_offset 6, -16
\tmovq\t%rsp, %rbp
\t.cfi_def_cfa_register 6
\tsubq\t$32, %rsp
\tleaq\t.LC2(%rip), %rax
\tmovq\t%rax, %rdi
\tmovl\t$0, %eax
\tcall\tprintf@PLT
\tleaq\t-32(%rbp), %rax
\tmovq\t%rax, %rsi
\tleaq\t.LC3(%rip), %rax
\tmovq\t%rax, %rdi
\tmovl\t$0, %eax
\tcall\tscanf@PLT
\tleaq\t-32(%rbp), %rax
\tmovq\t%rax, %rsi
\tleaq\t.LC4(%rip), %rax
\tmovq\t%rax, %rdi
\tmovl\t$0, %eax
\tcall\tprintf@PLT
\tnop
\tleave
\t.cfi_def_cfa 7, 8
\tret
\t.cfi_endproc
.LFE1:
\t.size\tstudent_login, .-student_login
\t.section\t.rodata
.LC5:
\t.string\t"=====================================\\n"
.LC6:
\t.string\t"     GreedHunterAcademy Labs\\n"
.LC7:
\t.string\t"      Inside The Stack Demo\\n"
.LC8:
\t.string\t"=====================================\\n\\n"
.LC9:
\t.string\t"\\nSession Ended Normally"
\t.text
\t.globl\tmain
\t.type\tmain, @function
main:
.LFB2:
\t.cfi_startproc
\tendbr64
\tpushq\t%rbp
\t.cfi_def_cfa_offset 16
\t.cfi_offset 6, -16
\tmovq\t%rsp, %rbp
\t.cfi_def_cfa_register 6
\tleaq\t.LC5(%rip), %rax
\tmovq\t%rax, %rdi
\tcall\tputs@PLT
\tleaq\t.LC6(%rip), %rax
\tmovq\t%rax, %rdi
\tmovl\t$0, %eax
\tcall\tprintf@PLT
\tleaq\t.LC7(%rip), %rax
\tmovq\t%rax, %rdi
\tmovl\t$0, %eax
\tcall\tprintf@PLT
\tleaq\t.LC8(%rip), %rax
\tmovq\t%rax, %rdi
\tcall\tputs@PLT
\tmovl\t$0, %eax
\tcall\tstudent_login
\tleaq\t.LC9(%rip), %rax
\tmovq\t%rax, %rdi
\tcall\tputs@PLT
\tmovl\t$0, %eax
\tpopq\t%rbp
\t.cfi_def_cfa 7, 8
\tret
\t.cfi_endproc
.LFE2:
\t.size\tmain, .-main
\t.ident\t"GCC: (Ubuntu 14.2.0-4ubuntu2) 14.2.0"
\t.section\t.note.GNU-stack,"",@progbits
\t.section\t.note.gnu.property,"a"
\t.align 8
\t.long\t1f - 0f
\t.long\t4f - 1f
\t.long\t5
0:
\t.string\t"GNU"
1:
\t.align 8
\t.long\t0xc0000002
\t.long\t3f - 2f
2:
\t.long\t0x3
3:
\t.align 8
4:`;

export const EXE_HEX_OUTPUT = `ELF Header:
  Magic:   7f 45 4c 46 02 01 01 00 00 00 00 00 00 00 00 00
  Class:                             ELF64
  Data:                              2's complement, little endian
  Version:                           1 (current)
  OS/ABI:                            UNIX - System V
  ABI Version:                       0
  Type:                              EXEC (Executable file)
  Machine:                           Advanced Micro Devices X86-64
  Version:                           0x1
  Entry point address:               0x401060
  Start of program headers:          64 (bytes into file)
  Start of section headers:          14264 (bytes into file)
  Flags:                             0x0
  Size of this header:               64 (bytes)
  Size of program headers:           56 (bytes)
  Number of program headers:         13
  Size of section headers:           64 (bytes)
  Number of section headers:         31

Hexdump of .text section:
00000000: 7f45 4c46 0201 0100 0000 0000 0000 0000  .ELF............
00000010: 0200 3e00 0100 0000 6010 4000 0000 0000  ..>.....` + "`" + `.@.....
00000020: 4000 0000 0000 0000 b837 0000 0000 0000  @........7......
00000030: 0000 0000 4000 3800 0d00 4000 1f00 1e00  ....@.8...@.....

Disassembly of section .text:
0000000000401060 <_start>:
  401060: f3 0f 1e fa           endbr64
  401064: 31 ed                 xor    %ebp,%ebp
  401066: 49 89 d1              mov    %rdx,%r9
  401069: 5e                    pop    %rsi
  40106a: 48 89 e2              mov    %rsp,%rdx
  40106d: 48 83 e4 f0           and    $0xfffffffffffffff0,%rsp
  401071: 50                    push   %rax
  401072: 54                    push   %rsp
  401073: 4c 8d 05 86 01 00 00  lea    0x186(%rip),%r8
  40107a: 48 8d 0d 0f 01 00 00  lea    0x10f(%rip),%rcx
  401081: 48 8d 3d 96 00 00 00  lea    0x96(%rip),%rdi
  401088: ff 15 52 2f 00 00     call   *0x2f52(%rip)
  40108e: f4                    hlt

00000000004010f0 <admin_panel>:
  4010f0: f3 0f 1e fa           endbr64
  4010f4: 55                    push   %rbp
  4010f5: 48 89 e5              mov    %rsp,%rbp
  4010f8: 48 8d 05 09 0f 00 00  lea    0xf09(%rip),%rax
  4010ff: 48 89 c7              mov    %rax,%rdi
  401102: e8 29 ff ff ff        call   401030 <puts@plt>
  401107: 48 8d 05 0a 0f 00 00  lea    0xf0a(%rip),%rax
  40110e: 48 89 c7              mov    %rax,%rdi
  401111: e8 1a ff ff ff        call   401030 <puts@plt>
  401116: 90                    nop
  401117: 5d                    pop    %rbp
  401118: c3                    ret

0000000000401119 <student_login>:
  401119: f3 0f 1e fa           endbr64
  40111d: 55                    push   %rbp
  40111e: 48 89 e5              mov    %rsp,%rbp
  401121: 48 83 ec 20           sub    $0x20,%rsp
  401125: 48 8d 05 ec 0e 00 00  lea    0xeec(%rip),%rax    ; "Enter Username: "
  40112c: 48 89 c7              mov    %rax,%rdi
  40112f: b8 00 00 00 00        mov    $0x0,%eax
  401134: e8 e7 fe ff ff        call   401020 <printf@plt>
  401139: 48 8d 45 e0           lea    -0x20(%rbp),%rax    ; username buffer [20 bytes]
  40113d: 48 89 c6              mov    %rax,%rsi
  401140: 48 8d 05 d1 0e 00 00  lea    0xed1(%rip),%rax    ; "%s"
  401147: 48 89 c7              mov    %rax,%rdi
  40114a: b8 00 00 00 00        mov    $0x0,%eax
  40114f: e8 dc fe ff ff        call   401030 <scanf@plt>  ; VULNERABLE: no bounds check!
  401154: 48 8d 45 e0           lea    -0x20(%rbp),%rax
  401158: 48 89 c6              mov    %rax,%rsi
  40115b: 48 8d 05 be 0e 00 00  lea    0xebe(%rip),%rax    ; "\\nWelcome %s\\n"
  401162: 48 89 c7              mov    %rax,%rdi
  401165: b8 00 00 00 00        mov    $0x0,%eax
  40116a: e8 b1 fe ff ff        call   401020 <printf@plt>
  40116f: 90                    nop
  401170: c9                    leave
  401171: c3                    ret

0000000000401172 <main>:
  401172: f3 0f 1e fa           endbr64
  401176: 55                    push   %rbp
  401177: 48 89 e5              mov    %rsp,%rbp
  40117a: 48 8d 05 9f 0e 00 00  lea    0xe9f(%rip),%rax
  401181: 48 89 c7              mov    %rax,%rdi
  401184: e8 a7 fe ff ff        call   401030 <puts@plt>
  401189: b8 00 00 00 00        mov    $0x0,%eax
  40118e: 48 8d 05 93 0e 00 00  lea    0xe93(%rip),%rax
  401195: 48 89 c7              mov    %rax,%rdi
  401198: e8 83 fe ff ff        call   401020 <printf@plt>
  40119d: b8 00 00 00 00        mov    $0x0,%eax
  4011a2: 48 8d 05 85 0e 00 00  lea    0xe85(%rip),%rax
  4011a9: 48 89 c7              mov    %rax,%rdi
  4011ac: e8 6f fe ff ff        call   401020 <printf@plt>
  4011b1: 48 8d 05 68 0e 00 00  lea    0xe68(%rip),%rax
  4011b8: 48 89 c7              mov    %rax,%rdi
  4011bb: e8 70 fe ff ff        call   401030 <puts@plt>
  4011c0: b8 00 00 00 00        mov    $0x0,%eax
  4011c5: e8 4f ff ff ff        call   401119 <student_login>
  4011ca: 48 8d 05 4f 0e 00 00  lea    0xe4f(%rip),%rax
  4011d1: 48 89 c7              mov    %rax,%rdi
  4011d4: e8 57 fe ff ff        call   401030 <puts@plt>
  4011d9: b8 00 00 00 00        mov    $0x0,%eax
  4011de: 5d                    pop    %rbp
  4011df: c3                    ret`;

export const BASIC_COMPILE_OUTPUT = `$ gcc greedHunterDemo.c

Compilation successful.
Output: a.out (ELF 64-bit LSB executable)

File generated: a.out
  Size: 16,432 bytes
  Type: ELF 64-bit LSB executable, x86-64
  Linked: dynamically, interpreter /lib64/ld-linux-x86-64.so.2
  Libraries: libc.so.6

$ ./a.out
=====================================
     GreedHunterAcademy Labs
      Inside The Stack Demo
=====================================

`;

export const FINAL_COMPILE_OUTPUT = `$ gcc greedHunterDemo.c -o greedHunterDemo -g -fno-stack-protector -no-pie

Compilation successful.
Output: greedHunterDemo (ELF 64-bit LSB executable)

Files generated:
  greedHunterDemo  →  Main executable (no-PIE, debug symbols included)

Binary info:
  Type:    ELF 64-bit LSB executable, x86-64
  Entry:   0x401060
  Flags:   No stack canary | No ASLR (no-pie) | Debug info (DWARF)
  Size:    21,544 bytes

Security analysis:
  Stack Canary:   DISABLED  (-fno-stack-protector)
  PIE:            DISABLED  (-no-pie)
  RELRO:          Partial
  NX:             Enabled

  ⚠ Stack buffer overflow in student_login() is EXPLOITABLE
    username[20] + unbounded scanf → overwrites return address

$ checksec --file=greedHunterDemo
[*] 'greedHunterDemo'
    Arch:     amd64-64-little
    RELRO:    Partial RELRO
    Stack:    No canary found
    NX:       NX enabled
    PIE:      No PIE (0x400000)

$ ./greedHunterDemo
=====================================
     GreedHunterAcademy Labs
      Inside The Stack Demo
=====================================
`;

export const OBJECT_COMPILE_OUTPUT = `$ gcc -c greedHunterDemo.c

Compilation successful.
Output: greedHunterDemo.o (ELF 64-bit LSB relocatable)

File generated: greedHunterDemo.o
  Sections: .text, .data, .bss
  Symbols:  admin_panel, student_login, main
  Relocations: printf, scanf, puts (resolved by linker)
`;

export interface CommandDef {
  id: string;
  command: string;
  label: string;
  stage: string;
  stageColor: string;
  description: string;
  output: string;
  interactive?: { prompt: string; tailTemplate: string };
  generatedFile?: { name: string; content: string; type: string };
  processSteps: string[];
  flags: { flag: string; meaning: string }[];
}

export const COMMANDS: CommandDef[] = [
  {
    id: 'basic',
    command: 'gcc greedHunterDemo.c',
    label: 'Basic Compile',
    stage: 'All Stages',
    stageColor: '#22c55e',
    description:
      'Runs the full compilation pipeline: Preprocessing → Compilation → Assembly → Linking. Produces a.out by default.',
    output: BASIC_COMPILE_OUTPUT,
    interactive: {
      prompt: 'Enter Username: ',
      tailTemplate: '\nWelcome {input}\n\nSession Ended Normally',
    },
    generatedFile: {
      name: 'a.out',
      type: 'executable',
      content: EXE_HEX_OUTPUT,
    },
    processSteps: [
      '1. Preprocessor expands #include <stdio.h> and macros',
      '2. Compiler translates C source to x86-64 assembly',
      '3. Assembler converts .s to machine code object file .o',
      '4. Linker resolves printf/scanf symbols from libc, outputs a.out',
    ],
    flags: [
      { flag: 'greedHunterDemo.c', meaning: 'Input source file' },
      { flag: '(default output)', meaning: 'Produces a.out executable' },
    ],
  },
  {
    id: 'preprocess',
    command: 'gcc -E greedHunterDemo.c',
    label: 'Preprocess Only',
    stage: 'Stage 1: Preprocessing',
    stageColor: '#f59e0b',
    description:
      'Stops after the preprocessing stage. Outputs the fully expanded C source with all #include files inlined and macros replaced. This is the .i file content.',
    output: `Running preprocessor on greedHunterDemo.c...

Processing directives:
  → #include <stdio.h>  →  Expanding /usr/include/stdio.h
  → No #define macros found
  → No conditional compilation blocks

Output sent to stdout (pass -o output.i to save to file):
  Lines in original:    28
  Lines after expand:   ~840 (including all of stdio.h)
  Macros resolved:      0
  Files included:       12 (stdio.h and its dependencies)

--- Expanded output (greedHunterDemo.i) ---\n\n` + PREPROCESSED_OUTPUT,
    generatedFile: {
      name: 'greedHunterDemo.i',
      type: 'preprocessed',
      content: PREPROCESSED_OUTPUT,
    },
    processSteps: [
      '1. Reads greedHunterDemo.c line by line',
      '2. Finds #include <stdio.h> → locates /usr/include/stdio.h',
      '3. Recursively includes all referenced headers (bits/types.h, etc.)',
      '4. Replaces all macro references (none here)',
      '5. Strips comments',
      '6. Outputs flat C source with # line markers for debugging',
    ],
    flags: [
      { flag: '-E', meaning: 'Stop after preprocessing stage only' },
      { flag: 'greedHunterDemo.c', meaning: 'Input source file' },
      { flag: '(stdout)', meaning: 'Output sent to terminal by default' },
    ],
  },
  {
    id: 'assembly',
    command: 'gcc -S greedHunterDemo.c',
    label: 'Compile to ASM',
    stage: 'Stage 2: Compilation',
    stageColor: '#a78bfa',
    description:
      'Stops after the compilation stage. Converts C source to x86-64 AT&T syntax assembly language. Produces greedHunterDemo.s — human-readable machine instructions.',
    output: `Running C compiler on greedHunterDemo.c...

Compilation steps:
  → Parsing C source (lexical + syntax analysis)
  → Building Abstract Syntax Tree (AST)
  → Semantic analysis & type checking
  → Intermediate Representation (IR) generation
  → x86-64 code generation
  → Output: greedHunterDemo.s

Generated file: greedHunterDemo.s
  Size: 2,847 bytes
  Architecture: x86-64 (AMD64)
  Syntax: AT&T (GNU Assembler)
  Functions found: admin_panel, student_login, main

Key observations in assembly:
  • char username[20] → subq $32, %rsp  (32-byte stack frame)
  • scanf("%s", username) → call scanf@PLT  (no bounds check!)
  • return 0 → movl $0, %eax + ret

--- greedHunterDemo.s ---\n\n` + ASSEMBLY_OUTPUT,
    generatedFile: {
      name: 'greedHunterDemo.s',
      type: 'assembly',
      content: ASSEMBLY_OUTPUT,
    },
    processSteps: [
      '1. Preprocessor runs first (implicitly)',
      '2. Lexer tokenizes the C code',
      '3. Parser builds an AST (Abstract Syntax Tree)',
      '4. Semantic analyzer checks types and scopes',
      '5. Compiler backend generates x86-64 AT&T assembly',
      '6. Saves to greedHunterDemo.s',
    ],
    flags: [
      { flag: '-S', meaning: 'Stop after compilation (C → assembly)' },
      { flag: 'greedHunterDemo.c', meaning: 'Input source file' },
      {
        flag: '(auto output)',
        meaning: 'Creates greedHunterDemo.s automatically',
      },
    ],
  },
  {
    id: 'object',
    command: 'gcc -c greedHunterDemo.c',
    label: 'Assemble to Object',
    stage: 'Stage 3: Assembly',
    stageColor: '#22c55e',
    description:
      'Stops after the assembly stage. Generates a relocatable object file (.o) with unresolved external symbols for the linker.',
    output: OBJECT_COMPILE_OUTPUT,
    generatedFile: {
      name: 'greedHunterDemo.o',
      type: 'object',
      content: '',
    },
    processSteps: [
      '1. Preprocessor runs first (implicitly)',
      '2. Compiler generates x86-64 assembly',
      '3. Assembler outputs a relocatable object file (.o)',
      '4. External symbols remain unresolved for the linker',
    ],
    flags: [
      { flag: '-c', meaning: 'Stop after assembly (do not link)' },
      { flag: 'greedHunterDemo.c', meaning: 'Input source file' },
      { flag: '(auto output)', meaning: 'Creates greedHunterDemo.o automatically' },
    ],
  },
  {
    id: 'full',
    command: 'gcc greedHunterDemo.c -o greedHunterDemo -g -fno-stack-protector -no-pie',
    label: 'Full Debug Build',
    stage: 'All Stages + Flags',
    stageColor: '#ef4444',
    description:
      'Full compilation with debug symbols, stack protection disabled, and PIE disabled. This creates a binary that is intentionally vulnerable for security analysis and exploit development.',
    output: FINAL_COMPILE_OUTPUT,
    interactive: {
      prompt: 'Enter Username: ',
      tailTemplate: '\nWelcome {input}\n\nSession Ended Normally',
    },
    generatedFile: {
      name: 'greedHunterDemo.exe',
      type: 'executable',
      content: EXE_HEX_OUTPUT,
    },
    processSteps: [
      '1. Preprocessor: Expands stdio.h includes and macros',
      '2. Compiler: Generates x86-64 assembly WITH DWARF debug info (-g)',
      '3. Assembler: Converts to object code WITHOUT stack canary (-fno-stack-protector)',
      '4. Linker: Links libc, outputs to named file (-o greedHunterDemo)',
      '5. Binary placed at fixed address 0x400000 (-no-pie)',
    ],
    flags: [
      { flag: '-o greedHunterDemo', meaning: 'Name the output file' },
      { flag: '-g', meaning: 'Embed DWARF debug symbols for GDB' },
      {
        flag: '-fno-stack-protector',
        meaning: 'Disable stack canary (security mitigation)',
      },
      {
        flag: '-no-pie',
        meaning: 'Disable Position Independent Executable (fixed address)',
      },
    ],
  },
];
