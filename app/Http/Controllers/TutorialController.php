<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Barryvdh\DomPDF\Facade\Pdf;

class TutorialController extends Controller
{
    public function downloadTutorial()
    {
        $data = [
            'title' => 'Tutorial Penggunaan Role Management',
            'date' => date('d F Y'),
        ];

        $pdf = PDF::loadView('tutorial.role-management', $data);
        
        return $pdf->download('tutorial-role-management.pdf');
    }
}
