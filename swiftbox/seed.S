/* SysV x86-64. Same boxes and calibrated units as seed.c.
   RDI points to a 576 by 320 RGBA frame. RSI receives 20 records of five floats.
   The section contains both the complete function and its trained constants. */
.intel_syntax noprefix
.text
.global d
.type d, @function
d:
    push rbx
    push rbp
    xchg rdi,rsi
    xor eax, eax
    push 64
    pop rcx
.Lzero:
    push rax
    loop .Lzero
    push rsp
    pop rbp
    mov bh, 8
.Lband:
    mov bl, 40
.Lrow:
    push rbp
    mov dl, 8
.Lcell:
    mov cl, 72
.Lpixel:
    lodsb
    add [rbp], eax
    lodsb
    lodsb
    add [rbp+4], eax
    lodsb
    loop .Lpixel
    add rbp, 8
    dec dl
    jne .Lcell
    pop rbp
    dec bl
    jne .Lrow
    add rbp, 64
    dec bh
    jne .Lband
    lea rsi, [rip+.Lrules]
.Lclass:
    lodsw
    movzx ebp, al
    movzx edx, ah
    mul ah
    push rax
    push rsp
    pop rbx
    push 0
    mov cx, 257
    mov r9d, ecx
    mov ch, 3
.Ly:
    mov cl, 3
.Lx:
    mov eax, [rbx+rbp*4]
    sub eax, [rbx+rdx*4]
    cmp eax, [rsp]
    jl .Lskip
    mov [rsp], eax
    mov r9d, ecx
.Lskip:
    sub rbx, 8
    dec cl
    jne .Lx
    sub rbx, 40
    dec ch
    jne .Ly
    fild dword ptr [rsp]
    fdiv dword ptr [rip+.Lnorm]
    fstp dword ptr [rdi+16]
    pop rax
    pop rbp
    mov ecx, r9d
    mov dx, 0x0a12
.Laxis:
    mov eax, ebp
    and eax, 7
    inc eax
    mul dl
    xchg ebx, eax
    imul eax, edx, 8
    sub al, bl
    mul cl
    stosd
    lea eax, [rax+rbx*4]
    mov [rdi+4],eax
    shr ebp, 3
    shr ecx, 8
    shr edx, 8
    jne .Laxis
    movups xmm0, [rdi-8]
    cvtdq2ps xmm0,xmm0
    movups [rdi-8],xmm0
    add rdi,12
    cmp byte ptr [rsi],0
    jne .Lclass
    mov cl,64
.Lpop:
    pop rax
    loop .Lpop
    pop rbp
    pop rbx
    ret
.size d, .-d
.Lrules:
    .ascii "=^6)W[-f&-/:[jF=,-'KZ[K?7;glL?.=*/*;'jK'"
.Lnorm:
    .float 734400.
.section .note.GNU-stack,"",@progbits
