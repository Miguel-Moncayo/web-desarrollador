import { NextRequest, NextResponse } from 'next/server'
import testimonialsData from '@/data/testimonials.json'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const project = searchParams.get('project')
    const rating = searchParams.get('rating')
    const verified = searchParams.get('verified')
    
    let filteredTestimonials = testimonialsData.testimonials

    // Filter by project if specified
    if (project) {
      filteredTestimonials = filteredTestimonials.filter(
        (item) => item.project.toLowerCase().includes(project.toLowerCase())
      )
    }

    // Filter by minimum rating if specified
    if (rating) {
      const minRating = parseInt(rating)
      if (!isNaN(minRating)) {
        filteredTestimonials = filteredTestimonials.filter(
          (item) => item.rating >= minRating
        )
      }
    }

    // Filter by verified status if specified
    if (verified === 'true') {
      filteredTestimonials = filteredTestimonials.filter(
        (item) => item.verified === true
      )
    }

    // Get unique projects for filtering
    const uniqueProjects = [...new Set(testimonialsData.testimonials.map(item => item.project))]

    return NextResponse.json({
      success: true,
      data: filteredTestimonials,
      total: filteredTestimonials.length,
      projects: uniqueProjects,
      averageRating: testimonialsData.testimonials.reduce((sum, item) => sum + item.rating, 0) / testimonialsData.testimonials.length,
      timestamp: new Date().toISOString(),
    })

  } catch (error) {
    console.error('Error fetching testimonials data:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch testimonials data' 
      },
      { status: 500 }
    )
  }
}