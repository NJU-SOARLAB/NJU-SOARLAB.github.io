/* SysV x86-64 with BMI2. d(out,rgba) consumes 512 by 512 RGBA bytes.
   One 8-byte record per VOC category. The first four bytes are x0,y0,x1,y1
   in 1/256 image units. The second word is a contrast score in 1/1044480 units.
   All fitted data and the complete entry point are inside .text. */
.intel_syntax noprefix
.text
.global d
.type d, @function
d:
    xor eax,eax
    push 64
    pop rcx
.Lclear:
    push rax
    push rax
    loop .Lclear
    mov ecx,1048576
    mov r8d,0xe0703
.Lpixel:
    lodsb
    lea edx,[rcx-1]
    pext edx,edx,r8d
    add [rsp+rdx*4],eax
    loop .Lpixel
    lea rsi,[rip+.Ltaps]
    mov cl,20
.Lclass:
    lodsb
    movzx eax,al
    mov edx,[rsp+rax*4]
    xor al,172
    sub edx,[rsp+rax*4]
    jns .Lbox
    neg edx
    shr edx,1
    xor al,4
.Lbox:
    imul eax,eax,33683964
    stosd
    xchg eax,edx
    stosd
    loop .Lclass
    mov cl,128
.Lfree:
    pop rax
    loop .Lfree
    ret
.size d, .-d
.Ltaps:
    .byte 214,95,93,213,209,223,94,86,83,222,82,87,217,215,85,210,211,219,218,81
.section .note.GNU-stack,"",@progbits
