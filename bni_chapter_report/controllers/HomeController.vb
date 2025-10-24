Option Infer On
Option Strict Off

Imports System.Web.Mvc

Namespace Controllers
    Public Class HomeController
        Inherits Controller



        Function Index() As ActionResult
            Return View()
        End Function



    End Class
End Namespace
